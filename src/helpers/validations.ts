import * as yup from 'yup';

const phoneRegExp =
	/^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

export const registerSchema = yup
	.object({
		firstName: yup
			.string()
			.required('First Name is required')
			.min(3, 'First Name must be at at least 3 characters')
			.max(50, 'First Name must be at most 50 characters')
			.test(
				'no-only-spaces',
				'First Name cannot contain only spaces',
				(value) => {
					return value.trim() !== '';
				}
			),
		lastName: yup
			.string()
			.required('Last Name is required')
			.min(1, 'Last Name must be at at least 1 character')
			.max(50, 'Last Name must be at most 50 characters')
			.test(
				'no-only-spaces',
				'Last Name cannot contain only spaces',
				(value) => {
					return value?.trim() !== '';
				}
			),
		email: yup.string().email('Invalid email').required('Email is required'),
		phoneNumber: yup
			.string()
			.required('Phone Number is required')
			.matches(phoneRegExp, 'Phone Number is not valid'),
		floor: yup
			.number()
			.required('Floor is required')
			.typeError('Floor must be a number')
			.test('no-only-spaces', 'Floor cannot contain only spaces', (value) => {
				return (
					value === null ||
					value === undefined ||
					(typeof value === 'number' &&
						!isNaN(value) &&
						value.toString().trim() !== '')
				);
			}),
		apartmentNumber: yup
			.string()
			.required('Apartment is required')
			.test(
				'no-only-spaces',
				'Apartment cannot contain only spaces',
				(value) => {
					return value?.trim() !== '';
				}
			),
		password: yup
			.string()
			.required('Password is required')
			.min(8, 'Password must be at least 8 characters long')
			.matches(
				/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]+$/,
				'Require Uppercase, Lowercase, Special Char and Number'
			),
		confirmPassword: yup
			.string()
			.required('Confirm Password is required')
			.min(8, 'Confirm Password must be at least 8 characters long')
			.oneOf([yup.ref('password')], 'Passwords must match'),
	})
	.required();

export const loginSchema = yup
	.object({
		email: yup.string().email('Invalid email').required('Email is required'),
		password: yup
			.string()
			.required('Password is required')
			.min(8, 'Password must be at least 8 characters long'),
	})
	.required();

export const apartmentSchema = yup
	.object({
		floor: yup
			.number()
			.required('Floor is required')
			.typeError('Floor must be a number')
			.test('no-only-spaces', 'Floor cannot contain only spaces', (value) => {
				return (
					value === null ||
					value === undefined ||
					(typeof value === 'number' &&
						!isNaN(value) &&
						value.toString().trim() !== '')
				);
			}),
		apartmentNumber: yup
			.string()
			.required('Apartment is required')
			.test(
				'no-only-spaces',
				'Apartment cannot contain only spaces',
				(value) => {
					return value?.trim() !== '';
				}
			),
	})
	.required();

export const verifySchema = yup
	.object({
		otp: yup
			.string()
			.length(4, 'OTP must be a 4-digit number')
			.matches(/^\d+$/, 'OTP must be a number'),
	})
	.required();
