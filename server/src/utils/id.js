import { randomBytes } from 'node:crypto';

export const uid = (prefix = 'id') => `${prefix}_${randomBytes(6).toString('hex')}`;
