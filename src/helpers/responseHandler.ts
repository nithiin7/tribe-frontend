import { isDev } from './index';
import { AxiosError, AxiosResponse } from 'axios';

export function apiErrorHandler(err: AxiosError) {
	if (err.response) {
		switch (err.response.status) {
			case 500:
				isDev();
				break;
			case 503:
				window.location.href = '/maintenance';
				return;
			case 404:
				// window.location.href = '/404';
				return;
			case 401:
				localStorage.clear();
				setTimeout(() => {
					window.location.href = '/login';
				}, 600);
				break;
			default:
				break;
		}
		return err.response.data;
	}
	return new Error('Unexpected Error Occurred!');
}

export function apiSuccessHandler(res: AxiosResponse) {
	return res.data;
}
