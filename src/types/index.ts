export type APIRequest = {
	keyword: string;
	page: number;
};

export type APIResponse = {
	success: boolean;
	message: string;
	data?: object;
};

export type Page = {
	page: number;
	perPage: number;
	totalItems: number;
	totalPages: number;
};
