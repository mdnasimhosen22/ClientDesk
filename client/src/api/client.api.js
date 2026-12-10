// =================================================================
// CLIENT API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: mockDb er clients array theke data nito, uid() diye id banato
// Ekhon: backend server er /clients endpoint e request pathay
// =================================================================

import api from './axios';

// shob client er list ani
export async function listClients() {
  // GET /clients - backend orgName, ownerName, lastContact, nextFollowUp shoho pathay
  const { data } = await api.get('/clients');
  return data;
}

// ekta client er full detail ani
export async function getClient(id) {
  // GET /clients/:id - org + interactions + tasks + documents shoho full detail
  const { data } = await api.get(`/clients/${id}`);
  return data;
}

// notun client banai
export async function createClient(payload) {
  // POST /clients - body te name, orgId, status etc. pathai
  const { data } = await api.post('/clients', payload);
  return data;
}

// client edit kori
export async function updateClient(id, payload) {
  // PUT /clients/:id - oi id er client update kore
  const { data } = await api.put(`/clients/${id}`, payload);
  return data;
}

// client delete kori
export async function deleteClient(id) {
  // DELETE /clients/:id - client + tar shob data backend cascade kore muche dey
  await api.delete(`/clients/${id}`);
}
