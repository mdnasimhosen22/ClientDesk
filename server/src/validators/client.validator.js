// Client input check। Frontend এর ClientForm validation এর সাথে মিল রেখে।
const STATUSES = ['Active', 'Potential', 'Inactive'];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateClient(body) {
  const errors = [];
  if (!body.name || !String(body.name).trim()) errors.push("Enter the client's full name.");
  if (!body.orgId) errors.push('Choose the organization this client works for.');
  if (body.email && !EMAIL.test(body.email)) errors.push('Enter a valid email, like name@company.com.');
  if (body.status && !STATUSES.includes(body.status)) errors.push('Invalid status.');
  return errors;
}
