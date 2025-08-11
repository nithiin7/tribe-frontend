import { createSlice } from '@reduxjs/toolkit';
import { User } from 'types/types';
import * as actions from './actions';

export interface AuthState {
	user: User;
	isAuthenticated: boolean;
	loading: boolean;
	isAdmin: boolean;
	isUser: boolean;
	isVerified: boolean;
}

const initialState: AuthState = {
	user: {
		id: 0,
		firstName: '',
		lastName: '',
		email: '',
	},
	isAuthenticated: false,
	loading: false,
	isAdmin: false,
	isUser: false,
	isVerified: false,
};

/**
 * Fetching token from local storage on app start
 */
let token: string | null = '';
if (typeof window !== 'undefined') {
	token = localStorage.getItem('token');
}

export const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		clearPersistData(state) {
			state.user = {
				id: 0,
				firstName: '',
				lastName: '',
				email: '',
			};
			state.isAuthenticated = !!token;
			state.isAdmin = false;
			state.isUser = false;
			if (typeof window !== 'undefined') {
				localStorage.removeItem('token');
				localStorage.clear();
			}
		},
		updateVerified(state) {
			state.isVerified = true;
		},
	},
	extraReducers: (builder) => {
		builder
			/**
			 * Register
			 */
			.addCase(actions.register.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.register.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				const access_token = action.payload?.token || {};
				/**
				 * Setting token in local storage after register
				 */
				if (typeof window !== 'undefined') {
					localStorage.setItem('token', access_token);
				}
				state.user.id = action.payload.data.id;
				state.user.firstName = action.payload.data.firstName;
				state.user.lastName = action.payload.data.lastName;
				state.user.email = action.payload.data.email;
				state.isVerified = false;
				state.loading = false;
				state.isAuthenticated = true;
			})
			.addCase(actions.register.rejected, (state) => {
				state.loading = false;
			})
			/**
			 * Login
			 */
			.addCase(actions.login.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.login.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				const access_token = action.payload?.token || {};
				/**
				 * Setting token in local storage after register
				 */

				localStorage.setItem('token', access_token);
				state.user.id = action.payload.data.id;
				state.user.firstName = action.payload.data.firstName;
				state.user.lastName = action.payload.data.lastName;
				state.user.email = action.payload.data.email;
				state.isVerified = action.payload.data.isVerified;
				state.loading = false;
				state.isAuthenticated = true;
			})
			.addCase(actions.login.rejected, (state) => {
				state.loading = false;
			});
	},
});

export const { clearPersistData, updateVerified } = authSlice.actions;

export default authSlice.reducer;
