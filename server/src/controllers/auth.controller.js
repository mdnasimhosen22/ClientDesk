// Auth controller: login, current user, logout।
import * as authService from '../services/auth.service.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const login = wrap(async (req, res) => {
  const result = await authService.login(req.body.email, req.body.password);
  res.json(result); // { token, user }
});

export const me = wrap(async (req, res) => {
  res.json(authService.getSession(req.user));
});

export const logout = wrap(async (req, res) => {
  // JWT stateless — client token মুছলেই logout শেষ। এখানে শুধু ack দিই।
  res.json({ ok: true });
});
