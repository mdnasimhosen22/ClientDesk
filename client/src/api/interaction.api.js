// =================================================================
// INTERACTION API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: mockDb er interactions array theke data nito, followUpDone flag flip korto
// Ekhon: backend server er /interactions endpoint e request pathay
// =================================================================

import api from './axios';

// notun interaction (call/meeting/email/note) log kori
export async function addInteraction(payload) {
  // POST /interactions - body te clientId, type, summary, date, followUpDate pathai
  const { data } = await api.post('/interactions', payload);
  return data;
}

// interaction delete kori
export async function deleteInteraction(id) {
  // DELETE /interactions/:id
  await api.delete(`/interactions/${id}`);
}

// follow-up "Mark done" kori
export async function completeFollowUp(id) {
  // PATCH /interactions/:id/complete - backend followUpDone = true kore dey
  const { data } = await api.patch(`/interactions/${id}/complete`);
  return data;
}

// follow-up done undo kori (abar not done)
export async function reopenFollowUp(id) {
  // PATCH /interactions/:id/reopen - backend followUpDone = false kore dey
  const { data } = await api.patch(`/interactions/${id}/reopen`);
  return data;
}
