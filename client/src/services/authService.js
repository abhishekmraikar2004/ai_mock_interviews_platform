import API from './api.js';

const register = async (name, email, password) => {
  try {
    const response = await API.post('/auth/register', { name, email, password });
    console.log('REGISTER RESPONSE:', response.data);
    return response.data.data;
  } catch (error) {
    console.error('REGISTER ERROR:', error.response?.data || error.message);
    throw error;
  }
};

const emailLogin = async (email, password) => {
  try {
    const response = await API.post('/auth/login', { email, password });
    console.log('LOGIN RESPONSE:', response.data);
    return response.data.data;
  } catch (error) {
    console.error('LOGIN ERROR:', error.response?.data || error.message);
    throw error;
  }
};

const getMe = async () => {
  const response = await API.get('/auth/me');
  return response.data.data;
};

const logout = async () => {
  const response = await API.post('/auth/logout');
  return response.data;
};

export { register, emailLogin, getMe, logout };