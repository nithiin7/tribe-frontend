import api from '@utils/api';
import { LoginInputs, RegisterInputs, VerifyInputs } from 'types/inputs';

export const register = (data: RegisterInputs, options?: object) => {
	return api({
		url: 'v1/auth/register',
		method: 'POST',
		data,
		...options,
	});
};

export const login = (data: LoginInputs, options?: object) => {
	return api({
		url: 'v1/auth/login',
		method: 'POST',
		data,
		...options,
	});
};

export const verifyOTP = (data: VerifyInputs, options?: object) => {
	return api({
		url: 'v1/auth/verifyOTP',
		method: 'POST',
		data,
		...options,
	});
};

export const resendOTP = (data: VerifyInputs, options?: object) => {
	return api({
		url: 'v1/auth/resendOTP',
		method: 'POST',
		data,
		...options,
	});
};
