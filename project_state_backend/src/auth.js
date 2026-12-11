import { randomBytes, scrypt as scryptCallback, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt = promisify(scryptCallback);
export const digest = value => createHash('sha256').update(value).digest('hex');
export async function hashPassword(password) {
 const salt = randomBytes(16).toString('hex');
 return `${salt}:${(await scrypt(password, salt, 64)).toString('hex')}`;
}
export async function verifyPassword(password, stored) {
 const [salt, hash] = stored.split(':');
 const candidate = await scrypt(password, salt, 64);
 const expected = Buffer.from(hash, 'hex');
 return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}
