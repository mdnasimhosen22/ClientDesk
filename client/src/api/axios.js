// Backend তৈরি হলে এই instance দিয়ে request পাঠাবে।
// এখন mock চলছে বলে অন্য api ফাইলগুলো এটা ব্যবহার করছে না।
//
// বদলানোর নিয়ম (উদাহরণ): client.api.js এর listClients() এর ভেতরে
//   const { data } = await api.get('/clients'); return data;
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('cms_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('cms_token');
      if (window.location.pathname !== '/login') window.location.href = '/login';
    }
    const message = err.response?.data?.message || err.message;
    return Promise.reject(new Error(message));
  }
);

export default api;
