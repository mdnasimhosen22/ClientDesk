// Dashboard er sob statistic: counts, follow-ups, weekly chart data, recent activity, my tasks।
// Frontend এর getDashboard() যেই shape return করত, হুবহু সেটাই বানাই।
import * as clientModel from '../models/client.model.js';
import * as orgModel from '../models/organization.model.js';
import * as userModel from '../models/user.model.js';
import * as interactionModel from '../models/interaction.model.js';
import * as taskModel from '../models/task.model.js';
import { daysFromNow, diffDays, toISO } from '../utils/date.js';
import { visibleClients } from './client.service.js';

export function getDashboard(user) {
  const clients = visibleClients(user);
  const clientIds = new Set(clients.map((c) => c.id));

  const allClients = clientModel.listClients();
  const orgs = orgModel.listOrganizations();
  const users = userModel.listUsers();
  const clientById = (id) => allClients.find((c) => c.id === id);
  const orgOf = (cid) => orgs.find((o) => o.id === clientById(cid)?.orgId)?.name || '';

  const interactions = interactionModel.listInteractions().filter((i) => clientIds.has(i.clientId));

  // আগামী ৭ দিনের follow-up (overdue সহ)
  const followUps = interactions
    .filter((i) => i.followUpDate && !i.followUpDone && diffDays(i.followUpDate) <= 7)
    .map((i) => ({ ...i, clientName: clientById(i.clientId)?.name, orgName: orgOf(i.clientId) }))
    .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));

  // staff হলে শুধু নিজের task
  const tasks = taskModel.listTasks().filter((t) => (user.role === 'staff' ? t.assigneeId === user.id : true));
  const pendingTasks = tasks.filter((t) => t.status === 'Pending');

  // গত ৬ সপ্তাহের interaction count (chart এর জন্য)
  const weekly = [];
  for (let w = 5; w >= 0; w--) {
    const from = daysFromNow(-(w * 7 + 6));
    const to = daysFromNow(-(w * 7));
    const count = interactions.filter((i) => i.date >= from && i.date <= to).length;
    const label = new Date(from + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    weekly.push({ label, count });
  }

  const recent = [...interactions]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map((i) => ({ ...i, clientName: clientById(i.clientId)?.name, userName: users.find((u) => u.id === i.userId)?.name }));

  const myTasks = pendingTasks
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5)
    .map((t) => ({ ...t, clientName: clientById(t.clientId)?.name }));

  return {
    counts: {
      total: clients.length,
      Active: clients.filter((c) => c.status === 'Active').length,
      Potential: clients.filter((c) => c.status === 'Potential').length,
      Inactive: clients.filter((c) => c.status === 'Inactive').length,
      organizations: orgs.length,
      pendingTasks: pendingTasks.length,
      overdueTasks: pendingTasks.filter((t) => diffDays(t.dueDate) < 0).length,
    },
    followUps,
    weekly,
    recent,
    myTasks,
    generatedAt: toISO(new Date()),
  };
}
