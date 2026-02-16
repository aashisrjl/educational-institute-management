import axios, { AxiosRequestConfig } from 'axios';
import { API_URL } from '../constants';
import { TokenService } from '../utility';
import { ROUTES } from '@eduPlatform/routes/routes.constant';
import { refreshAuthToken } from '@eduPlatform/utility/refreshAuth';
import { QueryClient } from '@tanstack/react-query';
import { VIEW_PROFILE_KEY } from '@eduPlatform/constants/queryKeys';

interface RefreshQueueItem {
  config: AxiosRequestConfig;
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}

const httpClient = axios.create({
  baseURL: API_URL,
  paramsSerializer: {
    encode: (param) =>
      encodeURIComponent(param)
        .replace(new RegExp(/%2B/g), '%20')
        .replace(/%2520/, '%20'),
  },
});

const refreshAndRetryQueue: RefreshQueueItem[] = [];

let isRefreshing = false;

// Axios Request Interceptor
httpClient.interceptors.request.use(
  (config) => {
    const accessToken = TokenService.getToken('access_token');

    if (accessToken && config.headers) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  async (error) => {
    return Promise.reject(error);
  },
);

export const queryClient = new QueryClient();

// Axios Response Interceptor
httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const refresh_token = TokenService.getToken('refresh_token');
    if (refresh_token) {
      const status = error?.response?.status;
      const originalRequest = error.config as AxiosRequestConfig & {
        _retry?: boolean;
      };

      if (status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        if (!isRefreshing) {
          isRefreshing = true;

          try {
            const newAccessToken = await refreshAuthToken(refresh_token);

            // Update the token and process queued requests
            TokenService.setToken('access_token', newAccessToken);

            refreshAndRetryQueue.forEach(({ config, resolve, reject }) => {
              config.headers = {
                ...config.headers,
                Authorization: `Bearer ${newAccessToken}`,
              };
              axios
                .request(config)
                .then((response) => resolve(response))
                .catch((err) => reject(err));
            });

            refreshAndRetryQueue.length = 0; // Clear the queue
          } catch (refreshError) {
            refreshAndRetryQueue.forEach(({ reject }) => reject(refreshError));
            refreshAndRetryQueue.length = 0; // Clear the queue
            TokenService.logout();
            queryClient.invalidateQueries({ queryKey: [VIEW_PROFILE_KEY] });
            window.location.href = ROUTES.PUBLIC.generateFullPath('LOGIN');
            return Promise.reject(refreshError);
          } finally {
            isRefreshing = false;
          }
        }

        // Add the current request to the queue
        return new Promise((resolve, reject) => {
          refreshAndRetryQueue.push({
            config: originalRequest,
            resolve,
            reject,
          });
        });
      }
    }

    return Promise.reject(error);
  },
);

export { httpClient };
