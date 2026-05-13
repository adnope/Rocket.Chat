import { SignJWT, importPKCS8 } from 'jose';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const normalizeUrl = (value) => value.trim().replace(/\/+$/, '');

const toWorkspaceUrl = (value) => normalizeUrl(value).replace(/^https?:\/\/(.*)$/i, '$1');

const getArg = () => process.argv.slice(2).find((arg) => !arg.startsWith('--'));

const serverUrl =
	getArg() ||
	process.env.LICENSE_SERVER_URL ||
	process.env.MOCK_CLOUD_LICENSE_URL ||
	process.env.MOCK_CLOUD_LICENSE_DOMAIN ||
	process.env.ROOT_URL ||
	process.env.APP_DOMAIN;

if (!serverUrl) {
	console.error('Missing license server URL. Pass it as an argument or set LICENSE_SERVER_URL, ROOT_URL, or APP_DOMAIN.');
	process.exit(1);
}

const privateKeyPem = fs.readFileSync(path.join(__dirname, 'private.pem'), 'utf-8');
const privateKey = await importPKCS8(privateKeyPem, 'RS256');
const now = new Date();
const expireAt = new Date(now);
expireAt.setFullYear(expireAt.getFullYear() + 100);
const workspaceUrl = toWorkspaceUrl(serverUrl);

const licenseObject = {
	version: '3.0',
	information: {
		autoRenew: true,
		cancellable: true,
		trial: false,
		offline: true,
		createdAt: now.toISOString(),
		tags: [{ name: 'Enterprise', color: '#1D4ED8' }],
		grantedBy: { method: 'sales', seller: 'Rocket.Chat' },
		grantedTo: {
			name: 'AdNope Team',
			company: 'AdNope Enterprise',
			email: 'adnope@adnope.com',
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
	grantedModules: [
		{ module: 'canned-responses' },
		{ module: 'ldap-enterprise' },
		{ module: 'livechat-enterprise' },
		{ module: 'voip-enterprise' },
		{ module: 'engagement-dashboard' },
		{ module: 'push-privacy' },
		{ module: 'scalability' },
		{ module: 'teams-mention' },
		{ module: 'saml-enterprise' },
		{ module: 'oauth-enterprise' },
		{ module: 'federation' },
		{ module: 'videoconference-enterprise' },
		{ module: 'custom-roles' },
		{ module: 'abac' },
		{ module: 'auditing' },
		{ module: 'omnichannel-mobile-enterprise' },
		{ module: 'device-management' },
		{ module: 'message-read-receipt' },
		{ module: 'outlook-calendar' },
		{ module: 'hide-watermark' },
		{ module: 'accessibility-certification' },
		{ module: 'unlimited-presence' },
		{ module: 'contact-id-verification' },
		{ module: 'teams-voip' },
		{ module: 'outbound-messaging' },
	],
	limits: {
		activeUsers: [{ max: 999999, behavior: 'prevent_action' }],
		guestUsers: [{ max: 999999, behavior: 'prevent_action' }],
		roomsPerGuest: [{ max: 999999, behavior: 'prevent_action' }],
		privateApps: [{ max: 999999, behavior: 'prevent_action' }],
		marketplaceApps: [{ max: 999999, behavior: 'prevent_action' }],
		monthlyActiveContacts: [{ max: 999999, behavior: 'prevent_action' }],
	},
	cloudMeta: {},
};

const jwt = await new SignJWT(licenseObject)
	.setProtectedHeader({ alg: 'RS256' })
	.setIssuer('adnope')
	.setExpirationTime(Math.floor(expireAt.getTime() / 1000))
	.sign(privateKey);

const license = `RCV3_${jwt}`;

if (process.argv.includes('--raw')) {
	console.log(license);
} else if (process.argv.includes('--json')) {
	console.log(
		JSON.stringify(
			{
				workspaceUrl,
				license,
				expireAt: expireAt.toISOString(),
			},
			null,
			2,
		),
	);
} else {
	console.log(`WORKSPACE_URL:\n${workspaceUrl}\n`);
	console.log(`LICENSE:\n${license}`);
}
