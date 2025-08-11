'use client';
import { useLayoutEffect, useState } from 'react';
import { Controller, useForm, SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '@helpers/validations';
import * as authActions from '@store/auth/actions';
import toast from 'react-hot-toast';
import { useAppDispatch } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import { useRouter } from 'next/navigation';
import { LoginInputs } from 'types/inputs';
import { motion, AnimatePresence } from 'framer-motion';

import TextInput from '@components/utils/TextInput';
import Button from '@components/utils/Button';

import styles from './LoginForm.module.scss';

interface Props {
	className?: string;
	variant?: string;
}

const LoginForm = (props: Props) => {
	const { className, variant } = props;

	const [loading, setLoading] = useState<boolean>(false);
	const dispatch = useAppDispatch();
	const router = useRouter();
	const actions = bindActionCreators(authActions, dispatch);

	const {
		handleSubmit,
		formState: { errors },
		control,
	} = useForm<LoginInputs>({
		resolver: yupResolver(loginSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	const onSubmit: SubmitHandler<LoginInputs> = async (data) => {
		setLoading(true);
		try {
			const payload = {
				email: data.email,
				password: data.password,
			};

			const res: any = await (
				actions.login(payload) as unknown as { unwrap: () => unknown }
			).unwrap();

			if (res?.success) {
				toast.success('Logged in successfully');
				if (res?.data.isVerified) {
					router.push('/dashboard');
				} else {
					router.push('/verify');
				}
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

	useLayoutEffect(() => {
		if (localStorage.getItem('token')) {
			router.push('/dashboard');
		}
	}, []);

	return (
		<AnimatePresence>
			<motion.div
				className={`${styles.LoginForm} ${
					styles[`LoginForm__${variant}`]
				} ${className}`}
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				exit={{ opacity: 0, y: -20 }}
			>
				<form onSubmit={handleSubmit(onSubmit)}>
					<Controller
						control={control}
						name="email"
						render={({ field }) => (
							<motion.div
								className="LoginForm__field"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
							>
								<TextInput
									{...field}
									type="email"
									label="Email"
									placeholder="Enter Email*"
									errors={
										errors?.email?.message ? [errors.email.message] : undefined
									}
								/>
							</motion.div>
						)}
					/>
					<Controller
						control={control}
						name="password"
						render={({ field }) => (
							<motion.div
								className="LoginForm__field"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, y: -20 }}
							>
								<TextInput
									{...field}
									type="password"
									label="Password"
									placeholder="Enter Password*"
									errors={
										errors?.password?.message
											? [errors.password.message]
											: undefined
									}
								/>
							</motion.div>
						)}
					/>
					<motion.div
						className="LoginForm__button"
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -20 }}
					>
						<Button
							type="submit"
							label="Login"
							variant="full-width"
							loading={loading}
						/>
					</motion.div>
				</form>
			</motion.div>
		</AnimatePresence>
	);
};

export default LoginForm;
