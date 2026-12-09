import { createAction } from '@reduxjs/toolkit';
import type { AuthorizationStatus } from '../const';
import type { CityName } from '../types/offer';
import type { AuthInfo } from '../types/user';

export const changeCity = createAction<CityName>('city/change');

export const setAuthorizationStatus = createAction<AuthorizationStatus>('user/setAuthorizationStatus');

export const setUser = createAction<AuthInfo | null>('user/setUser');
