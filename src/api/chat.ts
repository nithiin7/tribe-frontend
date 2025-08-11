import api from '@utils/api';
import { ChatRoom } from 'types/types';

export const createChat = (data: ChatRoom, options?: object) => {
	return api({
		url: 'v1/chat/create',
		method: 'POST',
		data,
		...options,
	});
};

export const getUserChats = (data: ChatRoom, options?: object) => {
	return api({
		url: `v1/chat/get?keyword=${data.keyword}`,
		method: 'POST',
		data,
		...options,
	});
};

export const readMessage = (data: ChatRoom, options?: object) => {
	return api({
		url: 'v1/chat/read',
		method: 'POST',
		data,
		...options,
	});
};
