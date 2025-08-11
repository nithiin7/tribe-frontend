import { createAsyncThunk } from '@reduxjs/toolkit';
import * as apartmentAPI from '@api/apartment';
import { APIRequest } from 'types';
import { ApartmentInputs } from 'types/inputs';
import { Apartment } from 'types/types';

export const listApartments = createAsyncThunk(
	'apartment/listApartments',
	async (data: APIRequest, options) => {
		const res = await apartmentAPI.listApartments(data, options);
		return res;
	}
);

export const getOneApartment = createAsyncThunk(
	'apartment/getOneApartment',
	async (data: Apartment, options) => {
		const res = await apartmentAPI.getOneApartment(data, options);
		return res;
	}
);

export const getApartmentDetails = createAsyncThunk(
	'apartment/getApartmentDetails',
	async () => {
		const res = await apartmentAPI.getApartmentDetails();
		return res;
	}
);

export const createApartment = createAsyncThunk(
	'apartment/createApartment',
	async (data: ApartmentInputs, options) => {
		const res = await apartmentAPI.createApartment(data, options);
		return res;
	}
);
