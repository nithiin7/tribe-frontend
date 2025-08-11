'use client';
import { useLayoutEffect, useState } from 'react';
import { Controller, useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '@helpers/validations';
import * as authActions from '@store/auth/actions';
import * as apartmentActions from '@store/apartment/actions';
import { useAppDispatch } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import { useRouter } from 'next/navigation';

import { RegisterInputs } from 'types/inputs';
import TextInput from '@components/utils/TextInput';
import Button from '@components/utils/Button';
import SelectInput from '@components/utils/SelectInput';

import styles from './RegisterForm.module.scss';
import toast from 'react-hot-toast';

interface Props {
	className?: string;
	variant?: string;
}

const RegisterForm = (props: Props) => {
	const { className, variant } = props;

	const [loading, setLoading] = useState<boolean>(false);
	const [apartmentOptions, setApartmentOptions] = useState(null);
	const [floorOptions, setFloorOptions] = useState(null);
	const [selectedApartmentOption, setSelectedApartmentOption] =
		useState<any>(null);
	const [selectedFloorOption, setSelectedFloorOption] = useState<any>(null);

	const dispatch = useAppDispatch();
	const router = useRouter();
	const actions = bindActionCreators(authActions, dispatch);
	const apartmentAction = bindActionCreators(apartmentActions, dispatch);

	const {
		handleSubmit,
		formState: { errors },
		control,
		setValue,
		trigger,
	} = useForm<RegisterInputs>({
		resolver: yupResolver(registerSchema),
		defaultValues: {
			firstName: '',
			lastName: '',
			email: '',
			phoneNumber: '',
			apartmentNumber: '',
			password: '',
			confirmPassword: '',
		},
	});

	const fetchApartmentDetails = async () => {
		try {
			const res: any = await (
				apartmentAction.getApartmentDetails() as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();

			if (!res?.success) {
				toast.error(res.message);
			} else {
				const apartmentOptions = res?.data?.apartmentNumbers.map(
					(apartmentNumber: string) => ({
						value: apartmentNumber,
						label: apartmentNumber,
					})
				);
				setApartmentOptions(apartmentOptions);

				const floorOptions = res?.data?.floors.map((floor: number) => ({
					value: floor,
					label: floor,
				}));
				setFloorOptions(floorOptions);
			}
		} catch (err) {
			toast.error('Some error occurred');
		}
	};

	const handleChangeFloorOption = (e: any) => {
		const floorOption = e?.value;
		setValue('floor', floorOption);
		setSelectedFloorOption({ value: floorOption, label: floorOption });
		trigger('floor');
	};

	const handleChangeApartmentOption = (e: any) => {
		const apartmentOption = e?.value;
		setValue('apartmentNumber', apartmentOption);
		setSelectedApartmentOption({
			value: apartmentOption,
			label: apartmentOption,
		});
		trigger('apartmentNumber');
	};

	const onSubmit: SubmitHandler<RegisterInputs> = async (data) => {
		setLoading(true);
		try {
			const payload = {
				firstName: data.firstName,
				lastName: data.lastName,
				phoneNumber: data.phoneNumber,
				floor: data.floor,
				apartmentNumber: data.apartmentNumber,
				email: data.email,
				password: data.password,
				confirmPassword: data.confirmPassword,
			};

			const res: any = await (
				actions.register(payload) as unknown as { unwrap: () => unknown }
			).unwrap();
			if (res?.success) {
				toast.success('Registered successfully');
				router.push('/verify');
				setLoading(false);
			} else {
				toast.error(res.message);
				setLoading(false);
			}
		} catch (err) {
			toast.error('Some error occurred while registering');
			setLoading(false);
		}
	};

	useLayoutEffect(() => {
		if (localStorage.getItem('token')) {
			router.push('/dashboard');
		}
		fetchApartmentDetails();
	}, []);

	return (
		<div
			className={`${styles.RegisterForm} ${
				styles[`RegisterForm__${variant}`]
			} ${className}`}
		>
			<form onSubmit={handleSubmit(onSubmit)}>
				<div className="RegisterForm__column">
					<Controller
						control={control}
						name="firstName"
						render={({ field }) => (
							<TextInput
								{...field}
								type="text"
								label="First Name*"
								placeholder="Enter First Name"
								errors={
									errors?.firstName?.message
										? [errors.firstName.message]
										: undefined
								}
							/>
						)}
					/>
					<Controller
						control={control}
						name="lastName"
						render={({ field }) => (
							<TextInput
								{...field}
								type="text"
								label="Last Name*"
								placeholder="Enter Last Name"
								errors={
									errors?.lastName?.message
										? [errors.lastName.message]
										: undefined
								}
							/>
						)}
					/>
				</div>
				<Controller
					control={control}
					name="email"
					render={({ field }) => (
						<TextInput
							{...field}
							type="email"
							label="Email*"
							placeholder="Enter Email"
							errors={
								errors?.email?.message ? [errors.email.message] : undefined
							}
						/>
					)}
				/>
				<Controller
					control={control}
					name="phoneNumber"
					render={({ field }) => (
						<TextInput
							{...field}
							type="text"
							label="Phone Number*"
							placeholder="Enter Phone Number"
							errors={
								errors?.phoneNumber?.message
									? [errors.phoneNumber.message]
									: undefined
							}
						/>
					)}
				/>
				<div className="RegisterForm__column">
					{floorOptions && (
						<Controller
							control={control}
							name="floor"
							render={({ field }) => (
								<SelectInput
									{...field}
									label="Floor*"
									placeholder="Select Floor"
									options={floorOptions}
									value={selectedFloorOption}
									onChange={(e) => {
										handleChangeFloorOption(e);
									}}
									showErrors={true}
									isMulti={false}
									errors={
										errors?.floor?.message ? [errors.floor.message] : undefined
									}
								/>
							)}
						/>
					)}
					{apartmentOptions && (
						<Controller
							control={control}
							name="apartmentNumber"
							render={({ field }) => (
								<SelectInput
									{...field}
									options={apartmentOptions}
									label="Apartment*"
									placeholder="Enter Apartment"
									value={selectedApartmentOption}
									showErrors={true}
									onChange={(e) => {
										handleChangeApartmentOption(e);
									}}
									errors={
										errors?.apartmentNumber?.message
											? [errors.apartmentNumber.message]
											: undefined
									}
								/>
							)}
						/>
					)}
				</div>
				<div className="RegisterForm__column">
					<Controller
						control={control}
						name="password"
						render={({ field }) => (
							<TextInput
								{...field}
								type="password"
								label="Password*"
								placeholder="Enter Password"
								errors={
									errors?.password?.message
										? [errors.password.message]
										: undefined
								}
							/>
						)}
					/>
					<Controller
						control={control}
						name="confirmPassword"
						render={({ field }) => (
							<TextInput
								{...field}
								type="password"
								label="Confirm Password*"
								placeholder="Enter Confirm Password"
								errors={
									errors?.confirmPassword?.message
										? [errors.confirmPassword.message]
										: undefined
								}
							/>
						)}
					/>
				</div>
				<div className="RegisterForm__button">
					<Button
						type="submit"
						label="Register"
						variant="full-width"
						loading={loading}
					/>
				</div>
			</form>
		</div>
	);
};

export default RegisterForm;
