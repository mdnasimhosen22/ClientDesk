// কে কী করতে পারবে — এক জায়গায় রাখা হয়েছে।
// Backend এও একই rule enforce করতে হবে (শুধু frontend এ hide করলে যথেষ্ট না)।
const RULES = {
  'users:manage': ['admin'],
  'org:create': ['admin', 'manager'],
  'org:edit': ['admin', 'manager'],
  'org:delete': ['admin'],
  'client:create': ['admin', 'manager'],
  'client:edit': ['admin', 'manager'],
  'client:delete': ['admin'],
  'client:assign': ['admin', 'manager'],
  'interaction:create': ['admin', 'manager', 'staff'],
  'interaction:delete': ['admin', 'manager'],
  'task:create': ['admin', 'manager', 'staff'],
  'task:delete': ['admin', 'manager'],
  'task:assign': ['admin', 'manager'],
  'document:upload': ['admin', 'manager', 'staff'],
  'document:delete': ['admin', 'manager'],
};

export const can = (role, action) => !!role && (RULES[action] || []).includes(role);
