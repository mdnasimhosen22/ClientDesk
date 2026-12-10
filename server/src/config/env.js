import 'dotenv/config';

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret-change-me',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  dbFile: process.env.DB_FILE || 'data/clientdesk.db',
  uploadDir: process.env.UPLOAD_DIR || 'uploads',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
};
