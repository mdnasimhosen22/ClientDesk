// Client er business logic: visibility rule + frontend যেভাবে data চায় সেভাবে shape করা।
import * as clientModel from '../models/client.model.js';
import * as interactionModel from '../models/interaction.model.js';
import * as taskModel from '../models/task.model.js';
import * as documentModel from '../models/document.model.js';
import * as orgModel from '../models/organization.model.js';
import * as userModel from '../models/user.model.js';
import { uid } from '../utils/id.js';
import { todayISO } from '../utils/date.js';
import { notFound, forbidden } from '../utils/response.js';

// Staff শুধু নিজের client দেখে। Admin/Manager সব দেখে। (mockDb এর visibleClients এর সমান)
export function visibleClients(user) {
  const all = clientModel.listClients();
  return user.role === 'staff' ? all.filter((c) => c.ownerId === user.id) : all;
}

export function assertClientVisible(user, clientId) {
  const c = clientModel.getClient(clientId);
  if (!c) throw notFound('Client not found.');
  if (user.role === 'staff' && c.ownerId !== user.id) throw forbidden('You do not have access to this client.');
  return c;
}

const userName = (usersMap, id) => usersMap.get(id)?.name || '—';

export function listClients(user) {
  const interactions = interactionModel.listInteractions();
  const orgs = new Map(orgModel.listOrganizations().map((o) => [o.id, o]));
  const users = new Map(userModel.listUsers().map((u) => [u.id, u]));

  return visibleClients(user).map((c) => {
    const mine = interactions.filter((i) => i.clientId === c.id);
    const lastContact = mine.map((i) => i.date).sort().pop() || null;
    const nextFollowUp =
      mine.filter((i) => i.followUpDate && !i.followUpDone).map((i) => i.followUpDate).sort()[0] || null;
    return {
      ...c,
      orgName: orgs.get(c.orgId)?.name || '—',
      ownerName: userName(users, c.ownerId),
      lastContact,
      nextFollowUp,
    };
  });
}

export function getClient(user, id) {
  const c = visibleClients(user).find((x) => x.id === id);
  if (!c) throw notFound('Client not found, or you do not have access to this client.');

  const orgs = orgModel.listOrganizations();
  const users = new Map(userModel.listUsers().map((u) => [u.id, u]));

  const interactions = interactionModel
    .listByClient(id)
    .sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id))
    .map((i) => ({ ...i, userName: userName(users, i.userId) }));

  const tasks = taskModel
    .listByClient(id)
    .sort((a, b) => (a.status === b.status ? a.dueDate.localeCompare(b.dueDate) : a.status === 'Done' ? 1 : -1))
    .map((t) => ({ ...t, assigneeName: userName(users, t.assigneeId) }));

  const documents = documentModel
    .listByClient(id)
    .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt))
    .map((d) => ({ ...d, uploadedByName: userName(users, d.uploadedBy) }));

  return {
    ...c,
    org: orgs.find((o) => o.id === c.orgId) || null,
    ownerName: userName(users, c.ownerId),
    interactions,
    tasks,
    documents,
  };
}

export function createClient(user, data) {
  const client = {
    id: uid('c'),
    ...data,
    name: data.name.trim(),
    ownerId: data.ownerId || user.id,
    createdAt: todayISO(),
  };
  return clientModel.createClient(client);
}

export function updateClient(id, data) {
  const existing = clientModel.getClient(id);
  if (!existing) throw notFound('Client not found.');
  return clientModel.updateClient(id, { ...data, name: data.name.trim() });
}

export function deleteClient(id) {
  const existing = clientModel.getClient(id);
  if (!existing) throw notFound('Client not found.');
  // interactions/tasks/documents FOREIGN KEY ON DELETE CASCADE তে auto delete হয়ে যায়
  clientModel.deleteClient(id);
}
