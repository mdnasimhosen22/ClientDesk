// ভুল route আর error handling।
// Frontend এর axios interceptor err.response.data.message পড়ে, তাই সব error
// { message: '...' } আকারে পাঠাই।
import { env } from '../config/env.js';

export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, req, res, next) {
  // multer এর error (যেমন 20MB এর বেশি file) এলে 400 দেখাই
  if (err && err.name === 'MulterError') {
    return res.status(400).json({ message: err.message });
  }
  const status = err.status || 500;
  const message =
    status === 500 && env.nodeEnv === 'production'
      ? 'Internal server error'
      : err.message || 'Internal server error';
  if (status === 500) console.error(err);
  res.status(status).json({ message });
}
