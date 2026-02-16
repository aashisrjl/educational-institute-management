import { API_URL } from '@eduPlatform/constants';
import { TokenService } from './storage';
import axios from 'axios';

const REFRESHTOKEN_API_ENDPOINT = '/users/token/refresh/';

export const refreshAuthToken = async (refresh: string) => {
  try {
    const response = await axios.post(
      REFRESHTOKEN_API_ENDPOINT,
      { refresh },
      { baseURL: API_URL },
    );
    const access = response?.data?.data?.access;
    if (access) {
      TokenService.setToken('access_token', access);
      return Promise.resolve(access);
    } else {
      throw new Error('Failed to refresh access token');
    }
  } catch (error) {
    return Promise.reject(error);
  }
};
