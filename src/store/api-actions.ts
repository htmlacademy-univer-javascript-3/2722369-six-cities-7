import { createAsyncThunk } from '@reduxjs/toolkit';
import type { Offer } from '../types/offer';
import type { ThunkOptions } from '../types/state';

export const fetchOffers = createAsyncThunk<Offer[], undefined, ThunkOptions>(
  'offers/fetch',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offer[]>('/offers');

    return data;
  },
);
