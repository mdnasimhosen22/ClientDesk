// Demo data seeder — mockDb.js (frontend) এর exact same data, তবে password bcrypt hash করা।
// প্রথমবার DB খালি থাকলে auto চলে। Manual চালাতে: npm run seed
import bcrypt from 'bcryptjs';
import { pathToFileURL } from 'node:url';
import { db, applySchema, count } from './db.js';
import { daysFromNow } from '../utils/date.js';

const toSnake = (s) => s.replace(/[A-Z]/g, (m) => '_' + m.toLowerCase());

function insert(table, row) {
  const keys = Object.keys(row);
  const cols = keys.map(toSnake).join(', ');
  const placeholders = keys.map(() => '?').join(', ');
  db.prepare(`INSERT INTO ${table} (${cols}) VALUES (${placeholders})`).run(...keys.map((k) => row[k]));
}

export function seedIfEmpty() {
  applySchema();
  if (count('users') > 0) return false;

  const hash = (p) => bcrypt.hashSync(p, 10);

  const users = [
    { id: 'u1', name: 'Rafiq Ahmed', email: 'admin@clientdesk.com', passwordHash: hash('admin123'), role: 'admin', status: 'Active' },
    { id: 'u2', name: 'Nusrat Jahan', email: 'manager@clientdesk.com', passwordHash: hash('manager123'), role: 'manager', status: 'Active' },
    { id: 'u3', name: 'Tanvir Hasan', email: 'staff@clientdesk.com', passwordHash: hash('staff123'), role: 'staff', status: 'Active' },
    { id: 'u4', name: 'Sadia Islam', email: 'sadia@clientdesk.com', passwordHash: hash('staff123'), role: 'staff', status: 'Active' },
  ];

  const organizations = [
    { id: 'o1', name: 'Padma Textiles Ltd', industry: 'Textile & Garments', city: 'Dhaka', address: 'Tejgaon Industrial Area, Dhaka 1208', website: 'https://padmatextiles.example', phone: '+880 2 5501 2200', email: 'info@padmatextiles.example', createdAt: daysFromNow(-120) },
    { id: 'o2', name: 'Jamuna Tech Solutions', industry: 'Technology', city: 'Dhaka', address: 'Banani, Road 11, Dhaka 1213', website: 'https://jamunatech.example', phone: '+880 2 5504 1180', email: 'hello@jamunatech.example', createdAt: daysFromNow(-98) },
    { id: 'o3', name: 'Bogura Agro Foods', industry: 'Agriculture & Food', city: 'Bogura', address: 'Sherpur Road, Bogura 5800', website: 'https://boguraagro.example', phone: '+880 51 66 120', email: 'contact@boguraagro.example', createdAt: daysFromNow(-76) },
    { id: 'o4', name: 'Rajshahi Silk House', industry: 'Retail', city: 'Rajshahi', address: 'Saheb Bazar, Rajshahi 6100', website: 'https://rajshahisilk.example', phone: '+880 721 77 4410', email: 'sales@rajshahisilk.example', createdAt: daysFromNow(-60) },
    { id: 'o5', name: 'Meghna Logistics', industry: 'Logistics', city: 'Chattogram', address: 'Agrabad C/A, Chattogram 4100', website: 'https://meghnalogistics.example', phone: '+880 31 251 3300', email: 'ops@meghnalogistics.example', createdAt: daysFromNow(-44) },
    { id: 'o6', name: 'Sundarban Healthcare', industry: 'Healthcare', city: 'Khulna', address: 'KDA Avenue, Khulna 9100', website: 'https://sundarbanhealth.example', phone: '+880 41 72 0095', email: 'admin@sundarbanhealth.example', createdAt: daysFromNow(-21) },
  ];

  const clients = [
    { id: 'c1', orgId: 'o1', name: 'Kamal Hossain', email: 'kamal@padmatextiles.example', phone: '+880 1711 234 501', designation: 'Procurement Manager', status: 'Active', ownerId: 'u3', createdAt: daysFromNow(-110) },
    { id: 'c2', orgId: 'o1', name: 'Farhana Akter', email: 'farhana@padmatextiles.example', phone: '+880 1712 998 410', designation: 'Finance Director', status: 'Active', ownerId: 'u2', createdAt: daysFromNow(-95) },
    { id: 'c3', orgId: 'o2', name: 'Imran Khan', email: 'imran@jamunatech.example', phone: '+880 1819 220 345', designation: 'CTO', status: 'Active', ownerId: 'u3', createdAt: daysFromNow(-90) },
    { id: 'c4', orgId: 'o2', name: 'Shirin Sultana', email: 'shirin@jamunatech.example', phone: '+880 1915 667 802', designation: 'Head of Operations', status: 'Potential', ownerId: 'u4', createdAt: daysFromNow(-30) },
    { id: 'c5', orgId: 'o3', name: 'Abdul Karim', email: 'karim@boguraagro.example', phone: '+880 1711 889 120', designation: 'Managing Director', status: 'Active', ownerId: 'u4', createdAt: daysFromNow(-70) },
    { id: 'c6', orgId: 'o3', name: 'Rumana Begum', email: 'rumana@boguraagro.example', phone: '+880 1313 405 770', designation: 'Quality Lead', status: 'Inactive', ownerId: 'u3', createdAt: daysFromNow(-65) },
    { id: 'c7', orgId: 'o4', name: 'Mizanur Rahman', email: 'mizan@rajshahisilk.example', phone: '+880 1716 330 981', designation: 'Owner', status: 'Active', ownerId: 'u4', createdAt: daysFromNow(-55) },
    { id: 'c8', orgId: 'o4', name: 'Nasrin Parvin', email: 'nasrin@rajshahisilk.example', phone: '+880 1818 552 019', designation: 'Marketing Manager', status: 'Potential', ownerId: 'u2', createdAt: daysFromNow(-18) },
    { id: 'c9', orgId: 'o5', name: 'Jahid Hasan', email: 'jahid@meghnalogistics.example', phone: '+880 1711 010 233', designation: 'Fleet Manager', status: 'Active', ownerId: 'u3', createdAt: daysFromNow(-40) },
    { id: 'c10', orgId: 'o5', name: 'Tasnim Ara', email: 'tasnim@meghnalogistics.example', phone: '+880 1912 744 306', designation: 'Customer Success Lead', status: 'Potential', ownerId: 'u4', createdAt: daysFromNow(-12) },
    { id: 'c11', orgId: 'o6', name: 'Dr. Habibur Rahman', email: 'habib@sundarbanhealth.example', phone: '+880 1711 655 098', designation: 'Medical Director', status: 'Potential', ownerId: 'u3', createdAt: daysFromNow(-16) },
    { id: 'c12', orgId: 'o6', name: 'Sabina Yasmin', email: 'sabina@sundarbanhealth.example', phone: '+880 1814 223 590', designation: 'Administrator', status: 'Active', ownerId: 'u2', createdAt: daysFromNow(-9) },
  ];

  const interactions = [
    { id: 'i1', clientId: 'c1', type: 'Meeting', summary: 'Reviewed the Q4 supply plan. Kamal wants revised pricing for bulk orders above 5,000 units.', date: daysFromNow(-14), followUpDate: daysFromNow(-2), followUpDone: 0, userId: 'u3' },
    { id: 'i2', clientId: 'c1', type: 'Call', summary: 'Confirmed delivery schedule for the November shipment.', date: daysFromNow(-5), followUpDate: null, followUpDone: 0, userId: 'u3' },
    { id: 'i3', clientId: 'c2', type: 'Email', summary: 'Sent the revised invoice and payment terms. Waiting for sign-off from finance.', date: daysFromNow(-4), followUpDate: daysFromNow(0), followUpDone: 0, userId: 'u2' },
    { id: 'i4', clientId: 'c3', type: 'Meeting', summary: 'Demoed the reporting module. Imran asked about API access and single sign-on.', date: daysFromNow(-9), followUpDate: daysFromNow(2), followUpDone: 0, userId: 'u3' },
    { id: 'i5', clientId: 'c4', type: 'Call', summary: 'Intro call. Shirin is comparing three vendors and decides by month end.', date: daysFromNow(-3), followUpDate: daysFromNow(0), followUpDone: 0, userId: 'u4' },
    { id: 'i6', clientId: 'c5', type: 'Meeting', summary: 'Site visit at the Bogura plant. Discussed expanding the cold-chain contract.', date: daysFromNow(-20), followUpDate: daysFromNow(5), followUpDone: 0, userId: 'u4' },
    { id: 'i7', clientId: 'c5', type: 'Note', summary: 'Karim prefers WhatsApp for quick questions, email for anything contractual.', date: daysFromNow(-19), followUpDate: null, followUpDone: 0, userId: 'u4' },
    { id: 'i8', clientId: 'c6', type: 'Email', summary: 'No response to the last two renewal emails. Marked inactive.', date: daysFromNow(-48), followUpDate: null, followUpDone: 0, userId: 'u3' },
    { id: 'i9', clientId: 'c7', type: 'Call', summary: 'Mizanur approved the new catalogue photography package.', date: daysFromNow(-7), followUpDate: daysFromNow(1), followUpDone: 0, userId: 'u4' },
    { id: 'i10', clientId: 'c8', type: 'Email', summary: 'Shared the proposal for the Eid campaign.', date: daysFromNow(-2), followUpDate: daysFromNow(3), followUpDone: 0, userId: 'u2' },
    { id: 'i11', clientId: 'c9', type: 'Meeting', summary: 'Walked through the fleet tracking dashboard with Jahid and two drivers.', date: daysFromNow(-11), followUpDate: null, followUpDone: 0, userId: 'u3' },
    { id: 'i12', clientId: 'c10', type: 'Call', summary: 'Tasnim asked for a pilot on two routes before committing.', date: daysFromNow(-1), followUpDate: daysFromNow(4), followUpDone: 0, userId: 'u4' },
    { id: 'i13', clientId: 'c11', type: 'Email', summary: 'Sent the intro deck and a request for a call next week.', date: daysFromNow(-6), followUpDate: daysFromNow(-1), followUpDone: 0, userId: 'u3' },
    { id: 'i14', clientId: 'c12', type: 'Meeting', summary: 'Kick-off for the appointment scheduling setup. Sabina will share the doctor roster.', date: daysFromNow(-8), followUpDate: daysFromNow(6), followUpDone: 0, userId: 'u2' },
    { id: 'i15', clientId: 'c3', type: 'Call', summary: 'Quick check-in after the demo. No blockers.', date: daysFromNow(-24), followUpDate: null, followUpDone: 0, userId: 'u3' },
    { id: 'i16', clientId: 'c1', type: 'Email', summary: 'Sent the signed service agreement.', date: daysFromNow(-33), followUpDate: null, followUpDone: 0, userId: 'u3' },
  ];

  const tasks = [
    { id: 't1', clientId: 'c1', title: 'Send revised bulk pricing sheet', assigneeId: 'u3', dueDate: daysFromNow(-1), status: 'Pending', priority: 'High' },
    { id: 't2', clientId: 'c2', title: 'Get finance sign-off on the invoice', assigneeId: 'u2', dueDate: daysFromNow(1), status: 'Pending', priority: 'Medium' },
    { id: 't3', clientId: 'c3', title: 'Prepare API and SSO documentation', assigneeId: 'u3', dueDate: daysFromNow(3), status: 'Pending', priority: 'High' },
    { id: 't4', clientId: 'c4', title: 'Send comparison sheet against other vendors', assigneeId: 'u4', dueDate: daysFromNow(0), status: 'Pending', priority: 'Medium' },
    { id: 't5', clientId: 'c5', title: 'Draft cold-chain expansion proposal', assigneeId: 'u4', dueDate: daysFromNow(7), status: 'Pending', priority: 'Medium' },
    { id: 't6', clientId: 'c7', title: 'Book the photography studio', assigneeId: 'u4', dueDate: daysFromNow(2), status: 'Pending', priority: 'Low' },
    { id: 't7', clientId: 'c9', title: 'Share dashboard training video', assigneeId: 'u3', dueDate: daysFromNow(-6), status: 'Done', priority: 'Low' },
    { id: 't8', clientId: 'c10', title: 'Scope the two-route pilot', assigneeId: 'u4', dueDate: daysFromNow(5), status: 'Pending', priority: 'High' },
    { id: 't9', clientId: 'c12', title: 'Collect doctor roster from Sabina', assigneeId: 'u2', dueDate: daysFromNow(4), status: 'Pending', priority: 'Medium' },
    { id: 't10', clientId: 'c1', title: 'Send signed agreement copy to accounts', assigneeId: 'u3', dueDate: daysFromNow(-30), status: 'Done', priority: 'Low' },
  ];

  const documents = [
    { id: 'd1', clientId: 'c1', name: 'Service-Agreement-2026.pdf', size: 482113, uploadedBy: 'u3', uploadedAt: daysFromNow(-33) },
    { id: 'd2', clientId: 'c2', name: 'Invoice-1042-revised.pdf', size: 128944, uploadedBy: 'u2', uploadedAt: daysFromNow(-4) },
    { id: 'd3', clientId: 'c8', name: 'Eid-Campaign-Proposal.pptx', size: 2304118, uploadedBy: 'u2', uploadedAt: daysFromNow(-2) },
  ];

  for (const u of users) insert('users', u);
  for (const o of organizations) insert('organizations', o);
  for (const c of clients) insert('clients', c);
  for (const i of interactions) insert('interactions', i);
  for (const t of tasks) insert('tasks', t);
  for (const d of documents) insert('documents', d);

  return true;
}

// Direct chalaile (npm run seed): node src/config/seed.js
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const seeded = seedIfEmpty();
  console.log(seeded ? 'Database seeded with demo data.' : 'Database already has data — skipping seed.');
}
