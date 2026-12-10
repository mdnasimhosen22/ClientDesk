// Task controller। Update/toggle এ extra check: manager/admin অথবা নিজের task ছাড়া কেউ বদলাতে পারবে না।
import * as taskService from '../services/task.service.js';
import * as taskModel from '../models/task.model.js';
import { can } from '../middleware/role.middleware.js';
import { forbidden, notFound } from '../utils/response.js';

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

export const list = wrap(async (req, res) => res.json(taskService.listTasks(req.user)));
export const create = wrap(async (req, res) => res.status(201).json(taskService.createTask(req.user, req.body)));

export const update = wrap(async (req, res) => {
  const task = taskModel.getTask(req.params.id);
  if (!task) throw notFound('Task not found.');
  if (!can(req.user.role, 'task:assign') && task.assigneeId !== req.user.id) {
    throw forbidden('Only the assignee or a manager can edit this task.');
  }
  res.json(taskService.updateTask(req.params.id, req.body));
});

export const toggle = wrap(async (req, res) => {
  const task = taskModel.getTask(req.params.id);
  if (!task) throw notFound('Task not found.');
  if (!can(req.user.role, 'task:assign') && task.assigneeId !== req.user.id) {
    throw forbidden('Only the assignee or a manager can change this task.');
  }
  res.json(taskService.toggleTask(req.params.id));
});

export const remove = wrap(async (req, res) => {
  taskService.deleteTask(req.params.id);
  res.json({ ok: true });
});
