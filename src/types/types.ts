export type User = {
	id?: number;
	firstName?: string;
	lastName?: string;
	email?: string;
	phoneNumber?: string;
};

export type Apartment = {
	name?: string;
	owner?: string;
	floor: string;
	apartmentNumber: string;
	users?: User[];
};

export type ApartmentData = {
	page: number;
	perPage: number;
	totalItems: number;
	totalPages: number;
	data: Apartment[];
};

export type Message = {
	id?: string;
	chatRoomId?: number;
	receiverId?: number;
	senderId?: number;
	content?: string;
	createdAt?: number;
};

export type ChatRoom = {
	userId?: number;
	chatId?: string;
	chatRoomId?: string;
	senderId?: number;
	receiverId?: number;
	name?: string;
	members?: [];
	unreadMessages?: number;
	lastMessage?: any;
	lastMessageTime?: string;
	keyword?: string | null;
};

export type OnlineUser = {
	userId: number;
	socketId: string;
};

export type Notification = {
	id: number;
	icon: string;
	title: string;
	content: string;
};
