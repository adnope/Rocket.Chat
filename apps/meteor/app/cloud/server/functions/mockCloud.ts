import { CoreModules, type ILicenseV3, type LicenseModule } from '@rocket.chat/core-typings';
import { sign } from '@rocket.chat/jwt';

import { settings } from '../../../settings/server';

const MOCK_CLOUD_HOSTNAMES = new Set(['arch', '192.168.0.14', 'localhost', '127.0.0.1']);

const MOCK_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAu2111SGgJiPWpE9yaXoG
ZvfAn6VyU3MFg2vCYpGoeKs/d1+eLoZpVmjPiYaUq0u66YJdwH9LWGGe+2EW1AJy
p2U9MdZDWObeZxn5CNlz9UuuYSU6sRkSjrgpWbrJIp8sXX7gHvtbYbaUzXEC5CsF
Ez/X1rFdBi6aT9d0qUUKaiVZ2JAXMZRVvIJ4sqynRAI9tdD2c5xUoCU5hPTCazhp
cyDip4bIqILsJQym4CmU3a4QeUiE0j3XghLf9Cb8NWrXZIdDHa7e6mfcgatXS4HF
KXsC6So4UUIz247h5DRxKwPZquC5+flzEjBU+VLg35aGNT42Fg7CQWijHgl4Lr1S
SwIDAQAB
-----END PUBLIC KEY-----`;

const MOCK_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----
MIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQC7bXXVIaAmI9ak
T3JpegZm98CfpXJTcwWDa8Jikah4qz93X54uhmlWaM+JhpSrS7rpgl3Af0tYYZ77
YRbUAnKnZT0x1kNY5t5nGfkI2XP1S65hJTqxGRKOuClZuskinyxdfuAe+1thtpTN
cQLkKwUTP9fWsV0GLppP13SpRQpqJVnYkBcxlFW8gniyrKdEAj210PZznFSgJTmE
9MJrOGlzIOKnhsioguwlDKbgKZTdrhB5SITSPdeCEt/0Jvw1atdkh0Mdrt7qZ9yB
q1dLgcUpewLpKjhRQjPbjuHkNHErA9mq4Ln5+XMSMFT5UuDfloY1PjYWDsJBaKMe
CXguvVJLAgMBAAECggEADqfJ+W7mK2VNAM8XhqjcfEuuG62fqWfKjBKuge+ayUi2
rzpiT4gCD5gldj74PAaxaFXhx84MUa5cdJKMauqAFZfEd7Ol03tF87DjuK3sM8eF
rKHxG2z29wLudM42sQbaPLtRggqshBD3RLMsAzRb8rvgwDBhMj0NouWZgSzdWhxM
D/cWW9/udNqV6iIW6lD5AtpAFXKieRABVy1xNjCCOlbEtR6xiJ+WgTP1r3qh8+NS
zjP5rL/Z8ewZvi3xy0znDvT0YDD+6WkvqTp5x3k0ngQRFE7nxxabW4Nn+J9D2Ppi
TXrcdD1mXQwABfSc3eeWlWyPMokZX1pOLGpBzSwl7QKBgQD29nly8fUsxXkGcbEm
tFy4N0GFg2qX75n3K7cH3UQoRxLgAtXgSYvzJ0Xi5VQQWyAPtZYv9Z4ne5TnyFNX
6iSk9WfAJoHyTgKRNe2sxv1OkWBI8pwRU8iGgeSu800CWj6jcRLePSONZDxDOcts
2i8k2I4u52pNk6CUqn0fkGcOPwKBgQDCSUPpHWmKY904xLdo3JWk4CLwkPEsO1K2
tlH3a1+dRhUAec8GB2+CoXv8ohI3ufeZuoplz4iytZX9c9qjDtFIJaMUTjSWXcu5
umMFNylDjY3yBSSqbMiCtOvkW9LAqAtpPN5FsIDxEnjMlg8K/NBJ6DU0dnCBi4Cx
X0T/gBdQ9QKBgQCpM0MQOq/UpdL+VESgFPB1kf4FIH2WbSVakAvNio5Y3iETcz3f
deQ5io26H47Rye0Udj/Yyfo6aNQjXT+kuxmyHySfJILhZQsjPASD3K3N95I1SGse
//0iErqAFteLJhNGXYEk3FSQWb1j/aPfBzlHkEsR3aEaV2usj4Y8au4AdwKBgFYM
YPmEP1Q9uqMD7T+SQuzNIGxvpYEznQSzZ0Yv1h8wBOk7CcffzzGKGAHiPjNUOCds
CRPigOa1qgKhJzqEu4g6symxIXVfgXV26ZhLwAjdTvrb8EtS9tN9EeUIDiWpx7QK
c19mNxWOWtYxt+Pj6NRy9e2Qb2/Qu2TTjxmiP7FpAoGBANjuRNcnHDa5DsP8vm47
w+Q7rf38V1xO7j9FXh+1DpNOu++33H0HtDORtYLg/g3mo9L7oCHC33OA8+bvJkay
FEmLc7dV2zoh8ps0lwqVaT3ORhgg958VdUzkmZuv1yi6Cy3uBztuBTvLFJWVMbmj
tLJkAtFT+CG9N6vRcVdD1fjd
-----END PRIVATE KEY-----`;

export const MOCK_ACCESS_TOKEN = 'mock-cloud-access-token';

const MOCK_LICENSE_ISSUER = 'your-company';
const MOCK_LICENSE_TTL_MS = 100 * 365 * 24 * 60 * 60 * 1000;

const MOCK_LICENSE_MODULES = [...CoreModules] satisfies LicenseModule[];

type MockLicenseJwtPayload = ILicenseV3 & {
	iss: string;
	exp: number;
};

type MockLicenseData = {
	license: string;
	workspaceUrl: string;
	updatedAt: Date;
	expireAt: Date;
	modules: string;
};

let mockLicenseCache: MockLicenseData | undefined;

const normalizeUrl = (value: string) => value.replace(/\/$/, '');

const isTruthyEnv = (value: string | undefined) => ['1', 'true', 'yes'].includes(value?.toLowerCase() ?? '');

const getMockCloudUrl = () => normalizeUrl(process.env.MOCK_CLOUD_LICENSE_URL || process.env.ROOT_URL || 'http://localhost:3000');

const getCloudUrl = () => {
	if (isTruthyEnv(process.env.MOCK_CLOUD)) {
		return getMockCloudUrl();
	}

	return normalizeUrl(settings.get<string>('Cloud_Url') || process.env.ROOT_URL || 'http://localhost:3000');
};

const getSiteUrl = () => normalizeUrl(settings.get<string>('Site_Url') || process.env.ROOT_URL || getCloudUrl());

const getWorkspaceUrl = () =>
	normalizeUrl(process.env.MOCK_CLOUD_LICENSE_URL || process.env.MOCK_CLOUD_LICENSE_DOMAIN || getSiteUrl()).replace(
		/^https?:\/\/(.*)$/i,
		'$1',
	);

const getHostname = (value: string | undefined) => {
	if (!value) {
		return undefined;
	}

	try {
		return new URL(value.includes('://') ? value : `http://${value}`).hostname;
	} catch {
		return undefined;
	}
};

const isMockHostname = (value: string | undefined) => {
	const hostname = getHostname(value);
	return !!hostname && MOCK_CLOUD_HOSTNAMES.has(hostname);
};

const buildMockLicensePayload = (workspaceUrl: string, now: Date, expireAt: Date): MockLicenseJwtPayload => {
	const unlimitedPreventActionLimit = [{ max: 999999, behavior: 'prevent_action' as const }];

	return {
		version: '3.0',
		information: {
			autoRenew: true,
			cancellable: true,
			trial: false,
			offline: false,
			createdAt: now.toISOString(),
			tags: [{ name: 'Enterprise', color: '#1D4ED8' }],
			grantedBy: { method: 'sales', seller: 'Rocket.Chat' },
			grantedTo: {
				name: 'Ops Team',
				company: 'Example Enterprise',
				email: 'ops@example.com',
			},
		},
		validation: {
			serverUrls: [{ value: workspaceUrl, type: 'url' }],
			validPeriods: [
				{
					validUntil: expireAt.toISOString(),
					invalidBehavior: 'invalidate_license',
				},
			],
			legalTextAgreement: { type: 'required', acceptedVia: 'cloud' },
			statisticsReport: { required: true, allowedStaleInDays: 2 },
		},
		grantedModules: MOCK_LICENSE_MODULES.map((module) => ({ module })),
		limits: {
			activeUsers: unlimitedPreventActionLimit,
			guestUsers: unlimitedPreventActionLimit,
			roomsPerGuest: unlimitedPreventActionLimit,
			privateApps: unlimitedPreventActionLimit,
			marketplaceApps: unlimitedPreventActionLimit,
			monthlyActiveContacts: unlimitedPreventActionLimit,
		},
		cloudMeta: {},
		iss: MOCK_LICENSE_ISSUER,
		exp: Math.floor(expireAt.getTime() / 1000),
	};
};

const getMockLicenseData = async (): Promise<MockLicenseData> => {
	const workspaceUrl = getWorkspaceUrl();

	if (mockLicenseCache?.workspaceUrl === workspaceUrl) {
		return mockLicenseCache;
	}

	const updatedAt = new Date();
	const expireAt = new Date(updatedAt.getTime() + MOCK_LICENSE_TTL_MS);
	const payload = buildMockLicensePayload(workspaceUrl, updatedAt, expireAt);
	const jwt = await sign(payload, MOCK_PRIVATE_KEY);

	mockLicenseCache = {
		license: `RCV3_${jwt}`,
		workspaceUrl,
		updatedAt,
		expireAt,
		modules: MOCK_LICENSE_MODULES.join(','),
	};

	return mockLicenseCache;
};

export const isMockCloudEnabled = () => {
	const clientId = settings.get<string>('Cloud_Workspace_Client_Id') || '';
	const registrationUri = settings.get<string>('Cloud_Workspace_Registration_Client_Uri') || '';

	if (isTruthyEnv(process.env.MOCK_CLOUD)) {
		return true;
	}

	if (clientId.startsWith('client-id-test-')) {
		return true;
	}

	if (isMockHostname(registrationUri)) {
		return true;
	}

	if (isMockHostname(process.env.APP_DOMAIN) || isMockHostname(process.env.ROOT_URL) || isMockHostname(settings.get<string>('Site_Url'))) {
		return true;
	}

	try {
		return MOCK_CLOUD_HOSTNAMES.has(new URL(getCloudUrl()).hostname);
	} catch {
		return false;
	}
};

export const getMockCloudConfirmationPollData = async () => {
	const cloudUrl = getCloudUrl();
	const siteUrl = getSiteUrl();
	const workspaceId = settings.get<string>('Cloud_Workspace_Id') || 'uet';
	const licenseData = await getMockLicenseData();

	return {
		successful: true,
		payload: {
			workspaceId,
			client_name: settings.get<string>('Cloud_Workspace_Name') || 'UET Workspace',
			client_id: 'client-id-test-12345',
			client_secret: 'client-secret-test-abcdef',
			redirect_uris: [`${siteUrl}/admin/cloud/oauth-callback`],
			publicKey: MOCK_PUBLIC_KEY,
			client_secret_expires_at: Math.floor(Date.now() / 1000) + 3600,
			registration_client_uri: `${cloudUrl}/register/${workspaceId}`,
			licenseData: {
				version: 3,
				address: siteUrl,
				license: licenseData.license,
				updatedAt: licenseData.updatedAt.toISOString(),
				modules: licenseData.modules,
				expireAt: licenseData.expireAt.toISOString(),
			},
		},
	};
};

export const getMockCloudRegistrationIntentData = () => ({
	device_code: 'mock-cloud-device-code',
	user_code: 'MOCK-CLOUD',
	verification_url: `${getSiteUrl()}/admin/cloud`,
	interval: 1,
	expires_in: 3600,
});

export const getMockWorkspaceAccessTokenResponse = (scope: string) => ({
	access_token: MOCK_ACCESS_TOKEN,
	expires_in: 3600,
	scope,
	token_type: 'Bearer',
});

export const getMockWorkspaceSyncResponse = async () => {
	const licenseData = await getMockLicenseData();

	return {
		workspaceId: settings.get<string>('Cloud_Workspace_Id') || 'uet',
		publicKey: settings.get<string>('Cloud_Workspace_PublicKey') || MOCK_PUBLIC_KEY,
		license: licenseData.license,
		removeLicense: false,
		cloudSyncAnnouncement: null,
	};
};

export const getMockWorkspaceLicensePayload = async () => {
	const licenseData = await getMockLicenseData();

	return {
		version: 3,
		address: getSiteUrl(),
		license: licenseData.license,
		updatedAt: licenseData.updatedAt,
		expireAt: licenseData.expireAt,
	};
};
