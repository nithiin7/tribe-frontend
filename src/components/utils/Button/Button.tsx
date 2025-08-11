import Loader from '../Loader';
import styles from './Button.module.scss';

interface Props {
	className?: string;
	variant?: 'none' | 'full-width';
	label: string;
	type: 'button' | 'submit' | 'reset';
	onClick?: () => void;
	form?: string;
	disabled?: boolean;
	loading?: boolean;
}

const Button = (props: Props) => {
	const { className, variant, label, type, onClick, form, disabled, loading } =
		props;
	return (
		<div
			className={`${styles.Button} ${
				styles[`Button__${variant}`]
			} ${className}`}
		>
			<button
				form={form}
				className={disabled ? 'l-btn l-btn--disabled' : 'l-btn'}
				type={type}
				aria-expanded="false"
				aria-label={label}
				onClick={onClick}
				disabled={disabled}
			>
				{!loading ? label : <Loader />}
			</button>
		</div>
	);
};

export default Button;
