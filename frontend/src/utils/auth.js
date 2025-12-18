// LocalStorage management for user authentication

export const saveUserData = (user, token) => {
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('token', token);
};

export const getUserData = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const getToken = () => {
  return localStorage.getItem('token');
};

export const isAuthenticated = () => {
  return !!getToken() && !!getUserData();
};

export const clearUserData = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
};

