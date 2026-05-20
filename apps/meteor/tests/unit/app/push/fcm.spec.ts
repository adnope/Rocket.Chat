import { expect } from 'chai';
import EJSON from 'ejson';
import { describe, it, afterEach } from 'mocha';
import proxyquire from 'proxyquire';
import sinon from 'sinon';

import type { PendingPushNotification, PushOptions } from '../../../../app/push/server/definition';

type SendFCMParameters = {
	userTokens: string | string[];
	notification: PendingPushNotification;
	_replaceToken: (currentToken: unknown, newToken: unknown) => void;
	_removeToken: (token: { gcm: string }) => void;
	options: PushOptions & { gcm: NonNullable<PushOptions['gcm']> };
};

type FCMRequest = {
	message: {
		token: string;
		notification?: unknown;
		data: Record<string, string>;
		android?: {
			priority?: 'HIGH' | 'NORMAL';
		};
	};
};

type FetchOptions = {
	method: string;
	headers: Record<string, string>;
	body: string;
};

type FetchResponse = {
	ok: boolean;
	status: number;
	headers: {
		get: (name: string) => string | null;
	};
	json: () => Promise<unknown>;
};

const okFetchResponse: FetchResponse = {
	ok: true,
	status: 200,
	headers: {
		get: () => null,
	},
	json: async () => ({}),
};

function buildSubject() {
	const fetchStub = sinon.stub().resolves(okFetchResponse);
	const logger = {
		debug: sinon.stub(),
		error: sinon.stub(),
		log: sinon.stub(),
	};

	const { sendFCM } = proxyquire.noCallThru().load('../../../../app/push/server/fcm', {
		'@rocket.chat/server-fetch': { serverFetch: fetchStub },
		'./logger': { logger },
	}) as { sendFCM: (params: SendFCMParameters) => void };

	return { sendFCM, fetchStub };
}

describe('Push Notifications [FCM]', () => {
	afterEach(() => {
		sinon.restore();
	});

	it('sends Android FCM messages as data-only payloads', () => {
		const { sendFCM, fetchStub } = buildSubject();
		const payload = {
			rid: 'room-id',
			message: {
				_id: 'message-id',
				msg: 'body',
			},
		};
		const notification: PendingPushNotification = {
			from: 'sender',
			title: 'Push title',
			text: 'Push body',
			badge: 7,
			sound: 'default',
			notId: 123,
			gcm: {
				image: 'https://example.test/push.png',
				style: 'inbox',
			},
			payload,
			createdAt: new Date('2026-05-18T00:00:00.000Z'),
			userId: 'user-id',
			contentAvailable: 1,
		};

		sendFCM({
			userTokens: ['token-1'],
			notification,
			_replaceToken: sinon.stub(),
			_removeToken: sinon.stub(),
			options: {
				uniqueId: 'unique-id',
				gcm: {
					apiKey: 'access-token',
					projectNumber: 'project-id',
				},
			},
		});

		expect(fetchStub.calledOnce).to.be.true;
		expect(fetchStub.firstCall.args[0]).to.equal('https://fcm.googleapis.com/v1/projects/project-id/messages:send');

		const options = fetchStub.firstCall.args[1] as FetchOptions;
		const request = JSON.parse(options.body) as FCMRequest;
		const { message } = request;

		expect(message).not.to.have.property('notification');
		expect(message.token).to.equal('token-1');
		expect(message.android).to.deep.equal({ priority: 'HIGH' });
		expect(message.data).to.deep.equal({
			'ejson': EJSON.stringify(payload),
			'title': 'Push title',
			'body': 'Push body',
			'image': 'https://example.test/push.png',
			'msgcnt': '7',
			'soundname': 'default',
			'notId': '123',
			'style': 'inbox',
			'content-available': '1',
		});
		expect(Object.values(message.data).every((value) => typeof value === 'string')).to.be.true;
	});
});
