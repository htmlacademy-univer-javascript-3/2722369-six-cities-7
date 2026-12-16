import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../const';
import { changeCity, setAuthorizationStatus, setUser } from './action';
import { fetchNearbyOffers, fetchOffer, fetchOffers, fetchReviews, postReview } from './api-actions';
import type { State } from '../types/state';

const initialState: State = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  currentOffer: null,
  nearbyOffers: [],
  reviews: [],
  isCurrentOfferNotFound: false,
  isReviewPosting: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  user: null,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(setAuthorizationStatus, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUser, (state, action) => {
      state.user = action.payload;
    })
    .addCase(fetchOffers.pending, (state) => {
      state.isOffersLoading = true;
    })
    .addCase(fetchOffers.fulfilled, (state, action) => {
      state.offers = action.payload;
      state.isOffersLoading = false;
    })
    .addCase(fetchOffers.rejected, (state) => {
      state.isOffersLoading = false;
    })
    .addCase(fetchOffer.pending, (state) => {
      state.currentOffer = null;
      state.isCurrentOfferNotFound = false;
    })
    .addCase(fetchOffer.fulfilled, (state, action) => {
      state.currentOffer = action.payload;
    })
    .addCase(fetchOffer.rejected, (state) => {
      state.isCurrentOfferNotFound = true;
    })
    .addCase(fetchNearbyOffers.pending, (state) => {
      state.nearbyOffers = [];
    })
    .addCase(fetchNearbyOffers.fulfilled, (state, action) => {
      state.nearbyOffers = action.payload;
    })
    .addCase(fetchReviews.pending, (state) => {
      state.reviews = [];
    })
    .addCase(fetchReviews.fulfilled, (state, action) => {
      state.reviews = action.payload;
    })
    .addCase(postReview.pending, (state) => {
      state.isReviewPosting = true;
    })
    .addCase(postReview.fulfilled, (state, action) => {
      state.reviews.unshift(action.payload);
      state.isReviewPosting = false;
    })
    .addCase(postReview.rejected, (state) => {
      state.isReviewPosting = false;
    });
});

export { reducer };
