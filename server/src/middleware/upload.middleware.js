// Document upload er jonno multer। File গুলো server/uploads/ ফোল্ডারে save হয়।
// DB তে শুধু file এর নাম + size + কে upload করেছে রাখি (frontend ওইটা-ই দেখায়)।
import multer from 'multer';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from '../config/env.js';
import { uid } from '../utils/id.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const serverRoot = resolve(__dirname, '../..');
const uploadDir = resolve(serverRoot, env.uploadDir);
mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const ext = (file.originalname.split('.').pop() || '').toLowerCase();
    cb(null, `${uid('file')}.${ext}`);
  },
});

export const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });
