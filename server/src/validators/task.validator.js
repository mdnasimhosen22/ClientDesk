// Task input check।
const PRIORITIES = ['Low', 'Medium', 'High'];

export function validateTask(body) {
  const errors = [];
  if (!body.title || !String(body.title).trim()) errors.push('Describe what needs to be done.');
  if (!body.clientId) errors.push('Choose the client this task is for.');
  if (!body.dueDate) errors.push('Pick a due date.');
  if (body.priority && !PRIORITIES.includes(body.priority)) errors.push('Invalid priority.');
  return errors;
}
