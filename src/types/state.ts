import type { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import type { CityName, Offer } from './offer';

export type State = {
  city: CityName;
  offers: Offer[];
  isOffersLoading: boolean;
};

export type AppDispatch = ThunkDispatch<State, AxiosInstance, AnyAction>;

export type ThunkOptions = {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
};
