import { createAsyncThunk } from '@reduxjs/toolkit';
import * as chatAPI from '@api/chat';
import { ChatRoom } from 'types/types';

export const createChat = createAsyncThunk(
	'chats/createChat',
	async (data: ChatRoom, options) => {
		const res = await chatAPI.createChat(data, options);
		return res;
	}
);

export const getUserChats = createAsyncThunk(
	'chats/getUserChats',
	async (data: ChatRoom, options) => {
		const res = await chatAPI.getUserChats(data, options);
		return res;
	}
);

export const readMessage = createAsyncThunk(
	'chats/readMessage',
	async (data: ChatRoom, options) => {
		const res = await chatAPI.readMessage(data, options);
		return res;
	}
);
