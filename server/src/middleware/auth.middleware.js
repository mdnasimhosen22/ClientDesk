// প্রতিটা protected request আসার আগে এই middleware চলে।
// JWT token check করে -> কোন user request করছে বের করে req.user এ বসায়।
// Token na thakle / invalid hole 401 দিয়ে দেয়।
import { verifyToken } from '../utils/token.js';
import { findUserById } from '../models/user.model.js';
import { unauthorized } from '../utils/response.js';

export async function requireAuth(req, res, next) {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) return next(unauthorized('Not authenticated.'));

    let payload;
    try {
      payload = verifyToken(token);
    } catch {
      return next(unauthorized('Session expired. Please log in again.'));
    }

    const user = findUserById(payload.userId);
    if (!user) return next(unauthorized('Account no longer exists.'));
    if (user.status !== 'Active') return next(unauthorized('This account is inactive.'));

    req.user = user; // controller e এখান থেকে current user পাবে
    next();
  } catch (e) {
    next(e);
  }
}
