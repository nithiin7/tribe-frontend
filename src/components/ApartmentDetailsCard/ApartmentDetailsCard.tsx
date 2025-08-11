import styles from './ApartmentDetailsCard.module.scss';

interface Props {
	className?: string;
	variant?: string;
	header: string;
	content: string | undefined;
}

const ApartmentDetailsCard = (props: Props) => {
	const { className, variant, header, content } = props;

	return (
		<div
			className={`${styles.ApartmentDetailsCard} ${
				styles[`ApartmentDetailsCard__${variant}`]
			} ${className}`}
		>
			<div className="DetailsCard__header">{header}</div>
			<div className="DetailsCard__content">{content}</div>
		</div>
	);
};

export default ApartmentDetailsCard;
