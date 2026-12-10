// =================================================================
// TASK API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: mockDb er tasks array theke data nito, status flip korto
// Ekhon: backend server er /tasks endpoint e request pathay
// =================================================================

import api from './axios';

// shob task er list ani
export async function listTasks() {
  // GET /tasks - clientName, orgName, assigneeName shoho ready list pathay
  const { data } = await api.get('/tasks');
  return data;
}

// notun task banai
export async function createTask(payload) {
  // POST /tasks - body te title, clientId, dueDate, priority etc. pathai
  const { data } = await api.post('/tasks', payload);
  return data;
}

// task edit kori
export async function updateTask(id, payload) {
  // PUT /tasks/:id - oi id er task update kore
  const { data } = await api.put(`/tasks/${id}`, payload);
  return data;
}

// task er status flip kori (Done <-> Pending)
export async function toggleTask(id) {
  // PATCH /tasks/:id/toggle - backend e status ulto kore dey
  // (put/delete na kore alada PATCH use kori karon eti ekta choto update)
  const { data } = await api.patch(`/tasks/${id}/toggle`);
  return data;
}

// task delete kori
export async function deleteTask(id) {
  // DELETE /tasks/:id
  await api.delete(`/tasks/${id}`);
}
