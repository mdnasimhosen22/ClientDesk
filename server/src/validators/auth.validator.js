// Login input check।
export function validateLogin(body) {
  const errors = [];
  if (!body.email || !String(body.email).trim()) errors.push('Email is required.');
  if (!body.password) errors.push('Password is required.');
  return errors;
}
