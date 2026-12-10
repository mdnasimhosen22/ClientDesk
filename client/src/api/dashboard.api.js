// =================================================================
// DASHBOARD API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: mockDb theke counts/followUps/weekly/recent/myTasks calculate korto
// Ekhon: backend e sob calculate kore READY data pathay (frontend e khali dekhe)
// =================================================================

import api from './axios';

// dashboard er shob data ani
export async function getDashboard() {
  // GET /dashboard - counts, followUps, weekly(chart), recent, myTasks shoho
  const { data } = await api.get('/dashboard');
  return data;
}
