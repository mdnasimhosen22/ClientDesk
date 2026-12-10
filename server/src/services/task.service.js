// Task er logic: staff filter + clientName/orgName/assigneeName join।
import * as taskModel from '../models/task.model.js';
import * as clientModel from '../models/client.model.js';
import * as orgModel from '../models/organization.model.js';
import * as userModel from '../models/user.model.js';
import { uid } from '../utils/id.js';
import { notFound, forbidden } from '../utils/response.js';
import { visibleClients } from './client.service.js';

export function listTasks(user) {
  const visible = new Set(visibleClients(user).map((c) => c.id));
  const clients = clientModel.listClients();
  const orgs = orgModel.listOrganizations();
  const users = new Map(userModel.listUsers().map((u) => [u.id, u]));
  const clientById = (id) => clients.find((c) => c.id === id);
  const orgById = (id) => orgs.find((o) => o.id === id);

  return taskModel
    .listTasks()
    .filter((t) => (user.role === 'staff' ? t.assigneeId === user.id || visible.has(t.clientId) : true))
    .map((t) => {
      const c = clientById(t.clientId);
      return {
        ...t,
        clientName: c?.name || '—',
        orgName: orgById(c?.orgId)?.name || '',
        assigneeName: users.get(t.assigneeId)?.name || '—',
      };
    });
}

export function createTask(user, data) {
  const client = clientModel.getClient(data.clientId);
  if (!client) throw notFound('Client not found.');
  if (user.role === 'staff' && client.ownerId !== user.id) throw forbidden('You do not have access to this client.');

  const task = {
    id: uid('t'),
    clientId: data.clientId,
    title: data.title.trim(),
    assigneeId: data.assigneeId || user.id,
    dueDate: data.dueDate,
    priority: data.priority,
    status: 'Pending',
  };
  return taskModel.createTask(task);
}

export function updateTask(id, data) {
  const existing = taskModel.getTask(id);
  if (!existing) throw notFound('Task not found.');
  return taskModel.updateTask(id, data.title ? { ...data, title: data.title.trim() } : data);
}

export function toggleTask(id) {
  const existing = taskModel.getTask(id);
  if (!existing) throw notFound('Task not found.');
  return taskModel.toggleTask(id);
}

export function deleteTask(id) {
  const existing = taskModel.getTask(id);
  if (!existing) throw notFound('Task not found.');
  taskModel.deleteTask(id);
}
