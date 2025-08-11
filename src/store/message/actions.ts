import { createAsyncThunk } from '@reduxjs/toolkit';
import * as messageAPI from '@api/message';
import { Message } from 'types/types';

export const getUserMessages = createAsyncThunk(
	'messages/getUserMessages',
	async (data: Message, options) => {
		const res = await messageAPI.getUserMessages(data, options);
		return res;
	}
);

export const sendMessage = createAsyncThunk(
	'messages/sendMessage',
	async (data: Message, options) => {
		const res = await messageAPI.sendMessage(data, options);
		return res;
	}
);
