import axios from 'axios';
import config from '../config';
import Qs from 'qs';
import { apiErrorHandler, apiSuccessHandler } from '@helpers/responseHandler';

const customAxios = axios.create({
	baseURL: config.API_URL,
	paramsSerializer: (params) => {
		return Qs.stringify(params, {
			arrayFormat: 'brackets',
		});
	},
});

customAxios.interceptors.request.use(
	(config) => {
		const token = localStorage.getItem('token');

		config.headers['Content-Type'] = `application/json`;
		config.headers['Authorization'] = token ? `Bearer ${token}` : '';

		return config;
	},
	function (error) {
		return Promise.reject(error);
	}
);

customAxios.interceptors.response.use(apiSuccessHandler, apiErrorHandler);

export default customAxios;
