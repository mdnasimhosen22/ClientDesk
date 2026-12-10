// Organization input check।
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateOrganization(body) {
  const errors = [];
  if (!body.name || !String(body.name).trim()) errors.push("Enter the organization's name.");
  if (!body.industry) errors.push('Choose an industry.');
  if (body.email && !EMAIL.test(body.email)) errors.push('Enter a valid email, like info@company.com.');
  if (body.website && !/^https?:\/\//i.test(body.website)) errors.push('Start the website with http:// or https://');
  return errors;
}
