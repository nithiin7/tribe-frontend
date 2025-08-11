import api from '@utils/api';

export const getAllUsers = (options?: object) => {
	return api({
		url: 'v1/user/list',
		method: 'GET',
		...options,
	});
};
