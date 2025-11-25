import apiClient from './apiClient';

// Servicio para intercambio ID Token (Firebase) -> JWT backend
export const exchangeFirebaseToken = async (idToken) => {
  // POST /auth/firebase { idToken }
  const resp = await apiClient.post('/auth/firebase', { idToken });
  return resp.data; // se espera { token: '...', user: { ... } } o manejo por cookie
};

// Endpoint para recuperar perfil backend si el JWT está en cookie
export const getMe = async () => {
  const resp = await apiClient.get('/auth/me');
  return resp.data;
};

export default {
  exchangeFirebaseToken,
  getMe
};
