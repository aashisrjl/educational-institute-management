import Cookie from 'js-cookie';

const getToken = (token_name = 'access_token') => {
  return Cookie.get(token_name);
};

const setToken = (key: string, value: string) => {
  Cookie.set(key, value);
};

const getTokenDetails = (token_data?: string) => {
  try {
    const token = token_data ? token_data : getToken();
    if (!token) return {}; // Return empty object if token is null

    const decoded = JSON.parse(window.atob(token.split('.')[1]));

    return decoded;
  } catch (e) {
    return {};
  }
};

const logout = () => {
  Cookie.remove('access_token');
  Cookie.remove('refresh_token');
  Cookie.remove('device-token');
};

const TokenService = {
  getToken,
  setToken,
  getTokenDetails,
  logout,
};

export { TokenService };
