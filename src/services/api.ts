import axios from 'axios';
import type { AxiosError, AxiosInstance } from 'axios';
import { dropToken, getToken } from './token';

const BACKEND_URL = '';
const REQUEST_TIMEOUT = 5000;
const UNAUTHORIZED_CODE = 401;

export const createAPI = (): AxiosInstance => {
  const api = axios.create({
    baseURL: BACKEND_URL,
    timeout: REQUEST_TIMEOUT,
  });

  api.interceptors.request.use((config) => {
    const token = getToken();

    if (token) {
      config.headers.set('X-Token', token);
    }

    return config;
  });

  api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === UNAUTHORIZED_CODE) {
        dropToken();
      }

      return Promise.reject(error);
    },
  );

  return api;
};
