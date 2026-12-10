// Organization er logic: list e clientCount, detail e client list (ownerName সহ)।
import * as orgModel from '../models/organization.model.js';
import * as clientModel from '../models/client.model.js';
import * as userModel from '../models/user.model.js';
import { uid } from '../utils/id.js';
import { todayISO } from '../utils/date.js';
import { notFound, badRequest } from '../utils/response.js';
import { visibleClients } from './client.service.js';

export function listOrganizations(user) {
  const clients = visibleClients(user);
  return orgModel
    .listOrganizations()
    .map((o) => ({ ...o, clientCount: clients.filter((c) => c.orgId === o.id).length }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getOrganization(user, id) {
  const org = orgModel.getOrganization(id);
  if (!org) throw notFound('Organization not found.');
  const users = new Map(userModel.listUsers().map((u) => [u.id, u]));
  const clients = visibleClients(user)
    .filter((c) => c.orgId === id)
    .map((c) => ({ ...c, ownerName: users.get(c.ownerId)?.name || '—' }));
  return { ...org, clients };
}

export function createOrganization(data) {
  const org = { id: uid('o'), ...data, name: data.name.trim(), createdAt: todayISO() };
  return orgModel.createOrganization(org);
}

export function updateOrganization(id, data) {
  const existing = orgModel.getOrganization(id);
  if (!existing) throw notFound('Organization not found.');
  return orgModel.updateOrganization(id, { ...data, name: data.name.trim() });
}

export function deleteOrganization(id) {
  const existing = orgModel.getOrganization(id);
  if (!existing) throw notFound('Organization not found.');
  if (clientModel.listClients().some((c) => c.orgId === id)) {
    throw badRequest('This organization still has clients. Move or delete them first.');
  }
  orgModel.deleteOrganization(id);
}
