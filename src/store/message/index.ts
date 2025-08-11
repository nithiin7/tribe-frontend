import { createSlice } from '@reduxjs/toolkit';
import * as actions from './actions';
import { Message } from 'types/types';

export interface MessageState {
	loading: boolean;
	Message: Message[];
	NewMessage: Message;
}

const initialState: MessageState = {
	loading: false,
	Message: [],
	NewMessage: {},
};

export const messageSlice = createSlice({
	name: 'message',
	initialState,
	reducers: {
		updateNewMessage(state, action) {
			state.NewMessage = action.payload;
		},
	},
	extraReducers: (builder) => {
		builder
			/**
			 * Get all Messages
			 */
			.addCase(actions.getUserMessages.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.getUserMessages.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.Message = action.payload.data;
				state.loading = false;
			})
			.addCase(actions.getUserMessages.rejected, (state) => {
				state.loading = false;
			})
			/**
			 * Send Message
			 */
			.addCase(actions.sendMessage.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.sendMessage.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.loading = false;
			})
			.addCase(actions.sendMessage.rejected, (state) => {
				state.loading = false;
			});
	},
});

export const { updateNewMessage } = messageSlice.actions;

export default messageSlice.reducer;
