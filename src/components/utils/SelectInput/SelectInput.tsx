import Select from 'react-select';

import styles from './SelectInput.module.scss';

const customStyles = {
	control: (baseStyles: any, state: any) => ({
		...baseStyles,
		border: 'none',
		background: '#f5f8fa',
		padding: '8px 0px',
		cursor: 'pointer',
		boxShadow: state.isFocused ? '0 0 0 0.2rem rgba(0,123,255,.25)' : null,
	}),
	indicatorSeparator: () => ({
		display: 'none',
	}),
	dropdownIndicator: (baseStyles: any) => ({
		...baseStyles,
	}),
	placeholder: (baseStyles: any, state: any) => ({
		...baseStyles,
		fontSize: '14px',
		color: state.isSelected ? '#33475b' : '#cfcfd0',
	}),
	option: (baseStyles: any, state: any) => ({
		...baseStyles,
		fontSize: '14px',
		backgroundColor: state.isFocused ? '#f4f4f6' : 'var(--color-white)',
		color: 'var(--color-black)',
	}),
};

interface Props {
	className?: string;
	variant?: string;
	options: any;
	label?: string;
	placeholder?: string;
	isMulti?: boolean;
	onChange?: (e: any) => void;
	showErrors?: boolean;
	errors?: any;
	value?: any;
	isDisabled?: boolean;
}

const SelectInput = (props: Props) => {
	const {
		variant,
		className,
		options,
		label,
		placeholder,
		isMulti,
		onChange,
		showErrors,
		errors,
		value,
		isDisabled,
	} = props;

	return (
		<div
			className={`${styles.SelectInput} ${
				styles[`SelectInput__${variant}`]
			} ${className}`}
		>
			<div className="form-item">
				<div className="input-text__label">
					{label ? <label htmlFor={label}>{label}</label> : null}
				</div>
				<div className="l-select">
					<Select
						styles={customStyles}
						options={options}
						value={value}
						placeholder={placeholder}
						isMulti={isMulti}
						onChange={onChange}
						isDisabled={isDisabled}
					/>
					{showErrors && (
						<div className="input-text__errors">
							{errors && errors.length > 0 && (
								<div className={'form-errors'}>
									{errors.map((error: any, index: number) => (
										<p key={index}>{error}</p>
									))}
								</div>
							)}
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default SelectInput;
