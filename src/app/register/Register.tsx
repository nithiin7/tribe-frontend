import Image from 'next/image';
import Link from 'next/link';

import RegisterForm from '@components/RegisterForm';
import styles from './Register.module.scss';
import { en } from '@helpers/lang';

import Logo from '@assets/icons/logo.png';

const Register = () => {
	return (
		<div className={`${styles.Register}`}>
			<div className="Register__app">
				<Image src={Logo} alt="Logo" height={300} width={300} quality={100} />
			</div>
			<div className="Register__form">
				<h2>Register</h2>
				<h3>
					{en.REGISTER_SUBHEADING}
					<Link href={'/login'}> Login here</Link>
				</h3>
				<RegisterForm />
			</div>
		</div>
	);
};

export default Register;
