import type { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import type { AxiosInstance } from 'axios';
import type { AuthorizationStatus } from '../const';
import type { CityName, Offer } from './offer';
import type { Review } from './review';
import type { AuthInfo } from './user';

export type State = {
  city: CityName;
  offers: Offer[];
  isOffersLoading: boolean;
  currentOffer: Offer | null;
  nearbyOffers: Offer[];
  reviews: Review[];
  isCurrentOfferNotFound: boolean;
  isReviewPosting: boolean;
  authorizationStatus: AuthorizationStatus;
  user: AuthInfo | null;
};

export type AppDispatch = ThunkDispatch<State, AxiosInstance, AnyAction>;

export type ThunkOptions = {
  dispatch: AppDispatch;
  state: State;
  extra: AxiosInstance;
};
