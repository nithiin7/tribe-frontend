import { createSlice } from '@reduxjs/toolkit';
import * as actions from './actions';
import { Apartment, ApartmentData } from 'types/types';

export interface ApartmentState {
	loading: boolean;
	ApartmentData: Apartment;
	ApartmentList: ApartmentData;
}

const initialState: ApartmentState = {
	loading: false,
	ApartmentData: {
		name: '',
		owner: '',
		floor: '',
		apartmentNumber: '',
	},
	ApartmentList: {
		page: 0,
		perPage: 0,
		totalItems: 0,
		totalPages: 0,
		data: [],
	},
};

export const apartmentSlice = createSlice({
	name: 'apartment',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			/**
			 * List Apartments
			 */
			.addCase(actions.listApartments.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.listApartments.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.ApartmentList = action.payload.data;
				state.loading = false;
			})
			.addCase(actions.listApartments.rejected, (state) => {
				state.loading = false;
			})
			/**
			 * Get Apartment Details
			 */
			.addCase(actions.getApartmentDetails.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.getApartmentDetails.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.ApartmentData = action.payload.data;
				state.loading = false;
			})
			.addCase(actions.getApartmentDetails.rejected, (state) => {
				state.loading = false;
			});
	},
});

// export const {} = apartmentSlice.actions;

export default apartmentSlice.reducer;
