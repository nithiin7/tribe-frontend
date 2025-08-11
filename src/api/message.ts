import api from '@utils/api';
import { Message } from 'types/types';

export const getUserMessages = (data: Message, options?: object) => {
	return api({
		url: `v1/message/get/${data.chatRoomId}`,
		method: 'GET',
		data,
		...options,
	});
};

export const sendMessage = (data: Message, options?: object) => {
	return api({
		url: 'v1/message/create',
		method: 'POST',
		data,
		...options,
	});
};
