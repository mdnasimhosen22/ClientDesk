// User controller (admin only)। Password bcrypt দিয়ে hash করে save করি।
import * as userModel from '../models/user.model.js';
import * as clientModel from '../models/client.model.js';
import * as taskModel from '../models/task.model.js';
import { hashPassword } from '../utils/hash.js';
import { uid } from '../utils/id.js';
import { badRequest, notFound } from '../utils/response.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, status: u.status });

export const list = wrap(async (req, res) => {
  const clients = clientModel.listClients();
  const tasks = taskModel.listTasks();
  const data = userModel.listUsers().map((u) => ({
    ...publicUser(u),
    clientCount: clients.filter((c) => c.ownerId === u.id).length,
    openTasks: tasks.filter((t) => t.assigneeId === u.id && t.status === 'Pending').length,
  }));
  res.json(data);
});

export const create = wrap(async (req, res) => {
  const { name, email, password, role, status } = req.body;
  if (!name || !String(name).trim()) throw badRequest("Enter the person's name.");
  if (!email || !EMAIL.test(email)) throw badRequest('Enter a valid email, like name@company.com.');
  if (!password || password.length < 6) throw badRequest('Use at least 6 characters.');
  if (userModel.emailExists(email)) throw badRequest('A user with this email already exists.');

  const passwordHash = await hashPassword(password);
  const user = userModel.createUser({
    id: uid('u'),
    name: name.trim(),
    email: email.trim(),
    passwordHash,
    role: role || 'staff',
    status: status || 'Active',
  });
  res.status(201).json(publicUser(user));
});

export const update = wrap(async (req, res) => {
  const id = req.params.id;
  if (!userModel.findUserById(id)) throw notFound('User not found.');
  const { name, email, role, status, password } = req.body;
  if (!name || !String(name).trim()) throw badRequest("Enter the person's name.");
  if (!email || !EMAIL.test(email)) throw badRequest('Enter a valid email, like name@company.com.');
  if (userModel.emailExists(email, id)) throw badRequest('A user with this email already exists.');

  const fields = { name: name.trim(), email: email.trim(), role, status };
  if (password) {
    if (password.length < 6) throw badRequest('Use at least 6 characters, or leave it blank.');
    fields.passwordHash = await hashPassword(password);
  }
  res.json(publicUser(userModel.updateUser(id, fields)));
});

export const remove = wrap(async (req, res) => {
  const id = req.params.id;
  if (!userModel.findUserById(id)) throw notFound('User not found.');
  const clients = clientModel.listClients();
  const tasks = taskModel.listTasks();
  if (clients.some((c) => c.ownerId === id) || tasks.some((t) => t.assigneeId === id)) {
    throw badRequest('This user still owns clients or tasks. Reassign them first, or set the user to Inactive.');
  }
  userModel.deleteUser(id);
  res.json({ ok: true });
});
