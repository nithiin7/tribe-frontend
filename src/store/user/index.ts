import { createSlice } from '@reduxjs/toolkit';
import * as actions from './actions';
import { User } from 'types/types';

export interface UserState {
	loading: boolean;
	Users: User[];
}

const initialState: UserState = {
	loading: false,
	Users: [],
};

export const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {},
	extraReducers: (builder) => {
		builder
			/**
			 * Get all Users
			 */
			.addCase(actions.getAllUsers.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.getAllUsers.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.Users = action.payload.data;
				state.loading = false;
			})
			.addCase(actions.getAllUsers.rejected, (state) => {
				state.loading = false;
			});
	},
});

// export const {} = chatSlice.actions;

export default userSlice.reducer;
