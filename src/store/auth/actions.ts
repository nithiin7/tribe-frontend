import { createAsyncThunk } from '@reduxjs/toolkit';
import * as authAPI from '@api/auth';
import { LoginInputs, RegisterInputs, VerifyInputs } from 'types/inputs';

export const register = createAsyncThunk(
	'auth/register',
	async (options: RegisterInputs) => {
		const res = await authAPI.register(options);
		return res;
	}
);

export const login = createAsyncThunk(
	'auth/login',
	async (options: LoginInputs) => {
		const res = await authAPI.login(options);
		return res;
	}
);

export const verifyOTP = createAsyncThunk(
	'auth/verifyOTP',
	async (data: VerifyInputs, options) => {
		const res = await authAPI.verifyOTP(data, options);
		return res;
	}
);

export const resendOTP = createAsyncThunk(
	'auth/resendOTP',
	async (data: VerifyInputs, options) => {
		const res = await authAPI.resendOTP(data, options);
		return res;
	}
);
