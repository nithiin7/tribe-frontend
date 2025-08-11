import { createAsyncThunk } from '@reduxjs/toolkit';
import * as userAPI from '@api/user';
import { User } from 'types/types';

export const getAllUsers = createAsyncThunk(
	'user/getAllUsers',
	async (data: User, options) => {
		const res = await userAPI.getAllUsers(options);
		return res;
	}
);
