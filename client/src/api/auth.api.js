// =================================================================
// AUTH API  —  EI FILE TA AGE mockDb USE KORTO, EKHON BACKEND USE KORE
// Age: browser er localStorage e session rakhto (setSession/clearSession)
// Ekhon: backend server er /auth endpoint e request pathay
// =================================================================

// axios instance import kori (base URL http://localhost:5000/api thik kora ache)
import api from './axios';

// login function - email ar password diye login kore
export async function login(email, password) {
  // backend e POST /auth/login e email+password pathai
  const { data } = await api.post('/auth/login', { email, password });
  // backend reply te token ar user duitai pathay - token ta localStorage e rakhi
  localStorage.setItem('cms_token', data.token);
  // user info return kori (AuthContext e setUser hoye jabe)
  return data.user;
}

// logout function
export async function logout() {
  // JWT token stateless, tai sudhu browser theke token muce dilei logout complete
  localStorage.removeItem('cms_token');
}

// current logged-in user ferot dey (page load hole AuthContext e use hoy)
export async function getSession() {
  // localStorage e token ache kina check kori
  const token = localStorage.getItem('cms_token');
  // token na thakle login kora nei - null return kori
  if (!token) return null;
  try {
    // token thakle backend e GET /auth/me diye user info ani
    const { data } = await api.get('/auth/me');
    return data;
  } catch {
    // token invalid/expire hole null return kori (login page dekhabe)
    return null;
  }
}
