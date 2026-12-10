// =================================================================
// ORGANIZATION API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Ekhon: backend server er /organizations endpoint e request pathay
// =================================================================

import api from './axios';

// shob organization er list ani
export async function listOrganizations() {
  // GET /organizations - protita org e clientCount koto ache shoho pathay
  const { data } = await api.get('/organizations');
  return data;
}

// ekta organization er detail ani
export async function getOrganization(id) {
  // GET /organizations/:id - oi org + tar vitore thaka clients list pathay
  const { data } = await api.get(`/organizations/${id}`);
  return data;
}

// notun organization banai
export async function createOrganization(payload) {
  // POST /organizations - body te name, industry, city etc. pathai
  const { data } = await api.post('/organizations', payload);
  return data;
}

// organization edit kori
export async function updateOrganization(id, payload) {
  // PUT /organizations/:id - oi id er org update kore
  const { data } = await api.put(`/organizations/${id}`, payload);
  return data;
}

// organization delete kori
export async function deleteOrganization(id) {
  // DELETE /organizations/:id - (client thakle backend block kore dey)
  await api.delete(`/organizations/${id}`);
}
