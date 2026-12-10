// =================================================================
// USER API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: mockDb er users array use korto (password plain text chilo)
// Ekhon: backend use kore (backend password bcrypt hash kore rakhe)
// Note: shob route admin only (backend e permission check ache)
// =================================================================

import api from './axios';

// shob user er list ani
export async function listUsers() {
  // GET /users - protita user er clientCount ar openTasks shoho pathay
  const { data } = await api.get('/users');
  return data;
}

// notun user banai
export async function createUser(payload) {
  // POST /users - body te name, email, password, role, status pathai
  const { data } = await api.post('/users', payload);
  return data;
}

// user edit kori
export async function updateUser(id, payload) {
  // PUT /users/:id - (password khali thakle backend change kore na)
  const { data } = await api.put(`/users/${id}`, payload);
  return data;
}

// user delete kori
export async function deleteUser(id) {
  // DELETE /users/:id - (user er client/task thakle backend block kore)
  await api.delete(`/users/${id}`);
}
