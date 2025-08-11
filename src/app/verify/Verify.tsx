'use client';
import { useEffect } from 'react';
import { useAppSelector } from '@store/hooks';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import Logo from '@assets/icons/logo.png';
import VerifyUser from '@components/VerifyUser';
import styles from './Verify.module.scss';

const Verify = () => {
	const router = useRouter();

	const { isVerified } = useAppSelector((state) => state.auth);

	useEffect(() => {
		if (isVerified) {
			router.push('/dashboard');
		}
	});

	return (
		<div className={`${styles.Verify}`}>
			<div className="Verify__app">
				<Image src={Logo} alt="Logo" height={300} width={300} quality={100} />
			</div>
			<div className="Verify__form">
				<h2>Verify Account</h2>
				<h3>Please enter the OTP send to your Email</h3>
				<VerifyUser />
			</div>
		</div>
	);
};

export default Verify;
