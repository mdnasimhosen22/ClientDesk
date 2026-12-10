// =================================================================
// DOCUMENT API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: mockDb e sudhu file er name + size save korto (asol upload nai chilo)
// Ekhon: backend e multer diye ASOL file upload hoy
// =================================================================

import api from './axios';

// document upload kori
export async function addDocument(clientId, file) {
  // file upload korar jonno FormData lagbe (normal JSON e file jay na)
  const form = new FormData();
  // kon client er document seta pathai
  form.append('clientId', clientId);
  // asol file ta 'file' field e pathai (backend multer ei field parse kore)
  form.append('file', file);
  // POST /documents - multipart data pathai
  const { data } = await api.post('/documents', form);
  return data;
}

// document delete kori
export async function deleteDocument(id) {
  // DELETE /documents/:id
  await api.delete(`/documents/${id}`);
}
