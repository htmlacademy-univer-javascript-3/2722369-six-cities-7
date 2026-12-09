import { createAsyncThunk } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../const';
import { dropToken, saveToken } from '../services/token';
import { setAuthorizationStatus, setUser } from './action';
import type { Offer } from '../types/offer';
import type { ThunkOptions } from '../types/state';
import type { AuthInfo, LoginData } from '../types/user';

export const fetchOffers = createAsyncThunk<Offer[], undefined, ThunkOptions>(
  'offers/fetch',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offer[]>('/offers');

    return data;
  },
);

export const checkAuth = createAsyncThunk<void, undefined, ThunkOptions>(
  'user/checkAuth',
  async (_arg, { extra: api, dispatch }) => {
    try {
      const { data } = await api.get<AuthInfo>('/login');

      dispatch(setUser(data));
      dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
    } catch {
      dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
    }
  },
);

export const login = createAsyncThunk<void, LoginData, ThunkOptions>(
  'user/login',
  async ({ email, password }, { extra: api, dispatch }) => {
    try {
      const { data } = await api.post<AuthInfo>('/login', { email, password });

      saveToken(data.token);
      dispatch(setUser(data));
      dispatch(setAuthorizationStatus(AuthorizationStatus.Auth));
    } catch {
      dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
    }
  },
);

export const logout = createAsyncThunk<void, undefined, ThunkOptions>(
  'user/logout',
  async (_arg, { extra: api, dispatch }) => {
    await api.delete('/login').catch(() => undefined);

    dropToken();
    dispatch(setUser(null));
    dispatch(setAuthorizationStatus(AuthorizationStatus.NoAuth));
  },
);
