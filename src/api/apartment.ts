import api from '@utils/api';
import { APIRequest } from 'types';
import { ApartmentInputs } from 'types/inputs';
import { Apartment } from 'types/types';

export const listApartments = (data: APIRequest, options?: object) => {
	return api({
		url: `v1/apartment/list?page=${data.page}&keyword=${data.keyword}`,
		method: 'GET',
		...options,
	});
};

export const getOneApartment = (data: Apartment, options?: object) => {
	return api({
		url: `v1/apartment/detail`,
		method: 'POST',
		data,
		...options,
	});
};

export const getApartmentDetails = (options?: object) => {
	return api({
		url: 'v1/apartment/details',
		method: 'GET',
		...options,
	});
};

export const createApartment = (data: ApartmentInputs, options?: object) => {
	return api({
		url: 'v1/apartment/create',
		method: 'POST',
		data,
		...options,
	});
};
