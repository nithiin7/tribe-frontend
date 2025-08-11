export type RegisterInputs = {
	firstName: string;
	lastName: string;
	email: string;
	phoneNumber: string;
	floor: number;
	apartmentNumber: string;
	password: string;
	confirmPassword: string;
};

export type LoginInputs = {
	email: string;
	password: string;
};

export type ChatInputs = {
	content: string;
};

export type ApartmentInputs = {
	floor: any;
	apartmentNumber: string;
};

export type VerifyInputs = {
	email?: string;
	otp?: string;
};
