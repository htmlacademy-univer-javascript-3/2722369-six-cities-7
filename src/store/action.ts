import { createAction } from '@reduxjs/toolkit';
import type { CityName } from '../types/offer';

export const changeCity = createAction<CityName>('city/change');
