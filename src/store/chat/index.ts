import { createSlice } from '@reduxjs/toolkit';
import * as actions from './actions';
import { ChatRoom, OnlineUser } from 'types/types';

export interface ChatState {
	loading: boolean;
	Chat: ChatRoom;
	Chats: ChatRoom[];
	OnlineUsers: OnlineUser[];
	selectedChat: {
		chatId: any;
		userId: any;
	};
}

const initialState: ChatState = {
	loading: false,
	Chat: {},
	Chats: [],
	OnlineUsers: [],
	selectedChat: {
		chatId: null,
		userId: null,
	},
};

export const chatSlice = createSlice({
	name: 'chat',
	initialState,
	reducers: {
		updateOnlineUsers(state, action) {
			state.OnlineUsers = action.payload;
		},
		setSelectedChat(state, action) {
			state.selectedChat.chatId = action.payload.chatId;
			state.selectedChat.userId = action.payload.userId;
		},
	},
	extraReducers: (builder) => {
		builder
			/**
			 * Create Chat
			 */
			.addCase(actions.createChat.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.createChat.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.loading = false;
			})
			.addCase(actions.createChat.rejected, (state) => {
				state.loading = false;
			})
			/**
			 * Get all chats
			 */
			.addCase(actions.getUserChats.pending, (state) => {
				state.loading = true;
			})
			.addCase(actions.getUserChats.fulfilled, (state, action: any) => {
				if (!action.payload?.success) {
					state.loading = false;
					return;
				}
				state.Chats = action.payload.data;
				state.loading = false;
			})
			.addCase(actions.getUserChats.rejected, (state) => {
				state.loading = false;
			});
	},
});

export const { updateOnlineUsers, setSelectedChat } = chatSlice.actions;

export default chatSlice.reducer;
