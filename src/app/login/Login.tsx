import Image from 'next/image';
import { en } from '@helpers/lang';
import LoginForm from '@components/LoginForm';

import styles from './Login.module.scss';

import Logo from '@assets/icons/logo.png';
import Link from 'next/link';

const Login = () => {
	return (
		<div className={`${styles.Login}`}>
			<div className="Login__app">
				<Image src={Logo} alt="Logo" height={300} width={300} quality={100} />
			</div>
			<div className="Login__form">
				<h2>Login</h2>
				<h3>
					{en.LOGIN_SUBHEADING}
					<Link href={'/register'}> Register here</Link>
				</h3>
				<LoginForm />
			</div>
		</div>
	);
};

export default Login;
