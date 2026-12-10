// Login / session logic। Password bcrypt দিয়ে compare, ঠিক হলে JWT token ফেরত দিই।
import { findUserByEmail } from '../models/user.model.js';
import { comparePassword } from '../utils/hash.js';
import { signToken } from '../utils/token.js';
import { HttpError } from '../utils/response.js';

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, status: u.status });

export async function login(email, password) {
  const user = findUserByEmail(email);
  if (!user || !(await comparePassword(password, user.passwordHash))) {
    throw new HttpError(401, 'Email or password is incorrect.');
  }
  if (user.status !== 'Active') {
    throw new HttpError(403, 'This account is inactive. Ask an admin to reactivate it.');
  }
  const token = signToken({ userId: user.id, role: user.role });
  return { token, user: publicUser(user) };
}

export function getSession(user) {
  return publicUser(user);
}
