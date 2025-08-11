'use client';
import { useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { verifySchema } from '@helpers/validations';
import { VerifyInputs } from 'types/inputs';
import * as authActions from '@store/auth/actions';

import Button from '@components/utils/Button';
import TextInput from '@components/utils/TextInput';
import { updateVerified } from '@store/auth';
import styles from './VerifyUser.module.scss';

interface Props {
	className?: string;
	variant?: string;
}

const VerifyUser = (props: Props) => {
	const { className, variant } = props;

	const dispatch = useAppDispatch();
	const router = useRouter();
	const actions = bindActionCreators(authActions, dispatch);

	const { email } = useAppSelector((state) => state.auth.user);

	const [loading, setLoading] = useState<boolean>(false);

	const {
		handleSubmit,
		formState: { errors },
		control,
	} = useForm<VerifyInputs>({
		resolver: yupResolver(verifySchema),
		defaultValues: {
			otp: '',
		},
	});

	const resendOTP = async () => {
		try {
			const res: any = await (
				actions.resendOTP({ email: email }) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();
			if (res?.success) {
				toast.error(res.message);
			}
		} catch (err) {
			toast.error('Some error occurred while logging in');
		}
	};

	const onSubmit: SubmitHandler<VerifyInputs> = async (data) => {
		try {
			setLoading(true);
			const res: any = await (
				actions.verifyOTP({ otp: data.otp, email: email }) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();
			if (res?.success) {
				toast.success('Email successfully verified');
				dispatch(updateVerified());
				router.push('/dashboard');
				setLoading(false);
			} else {
				toast.error(res.message);
				setLoading(false);
			}
		} catch (err) {
			toast.error('Some error occurred while logging in');
			setLoading(false);
		}
	};

	return (
		<div
			className={`${styles.VerifyUser} ${
				styles[`VerifyUser__${variant}`]
			} ${className}`}
		>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Controller
					control={control}
					name="otp"
					render={({ field }) => (
						<TextInput
							{...field}
							type="text"
							placeholder="xxxx"
							errors={errors?.otp?.message ? [errors.otp.message] : undefined}
						/>
					)}
				/>
				<Button
					label="Submit"
					type="submit"
					variant="full-width"
					loading={loading}
				/>
			</form>
			<h4>Didn&apos;t receive an OTP?</h4>
			<span onClick={() => resendOTP()}>Resend OTP</span>
		</div>
	);
};

export default VerifyUser;
