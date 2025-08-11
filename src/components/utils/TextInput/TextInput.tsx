import React, { Ref } from 'react';
import styles from './TextInput.module.scss';

interface Props {
	name: string;
	className?: string;
	variant?: string;
	label?: string;
	placeholder: string;
	type: 'text' | 'email' | 'password' | 'number';
	value?: string;
	onChange?: () => void;
	onBlur?: () => void;
	disabled?: boolean;
	errors?: string[];
}

const TextInput = React.forwardRef(
	(props: Props, ref: Ref<HTMLInputElement>) => {
		const {
			name,
			variant,
			className,
			label,
			placeholder,
			type,
			value,
			onChange,
			onBlur,
			disabled,
			errors,
		} = props;

		return (
			<div
				className={`${styles.TextInput} ${
					styles[`TextInput__${variant}`]
				} ${className}`}
			>
				{label && <label htmlFor="input-text">{label}</label>}
				<input
					id={name}
					name={name}
					value={value}
					type={type}
					ref={ref}
					onChange={onChange}
					onBlur={onBlur}
					placeholder={placeholder}
					aria-label={value}
					disabled={disabled}
				/>
				<div className="input-text__errors">
					{errors && errors.length > 0 && (
						<div className={'form-errors'}>
							{errors.map((error, index) => (
								<p key={index}>{error}</p>
							))}
						</div>
					)}
				</div>
			</div>
		);
	}
);

TextInput.displayName = 'TextInput';

TextInput.defaultProps = {
	className: '',
	variant: '',
	label: '',
	value: '',
	onChange: () => {},
	onBlur: () => {},
	disabled: false,
	errors: [],
};

export default TextInput;
