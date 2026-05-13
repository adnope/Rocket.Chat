import { jwtVerify, importSPKI } from 'jose';
import fs from 'fs';

const publicKeyPem = fs.readFileSync('./public.pem', 'utf-8');
const publicKey = await importSPKI(publicKeyPem, 'RS256');

const license = process.argv[2];

if (!license) {
	console.error('Missing license');
	process.exit(1);
}

if (!license.startsWith('RCV3_')) {
	throw new Error('Invalid prefix');
}

const token = license.slice(5);

const { payload } = await jwtVerify(token, publicKey, {
	issuer: 'adnope',
});

console.log('PAYLOAD:\n', payload);
