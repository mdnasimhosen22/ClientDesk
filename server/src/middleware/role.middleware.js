// Role ভিত্তিক permission। Frontend এর src/utils/permissions.js এর সাথে
// একদম same rule রাখা হয়েছে — frontend শুধু বাটন hide করে, backend আসল security দেয়।
import { forbidden } from '../utils/response.js';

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

// Route এ use করবো: requirePermission('client:delete')
export function requirePermission(action) {
  return (req, res, next) => {
    if (!can(req.user.role, action)) {
      return next(forbidden('You do not have permission to do this.'));
    }
    next();
  };
}
