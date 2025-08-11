import styles from './StatisticsCards.module.scss';

interface Props {
	className?: string;
	variant?: string;
	header: string;
	value: string;
	icon?: string;
}

const StatisticsCards = (props: Props) => {
	const { className, variant, header, value, icon } = props;
	return (
		<div
			className={`${styles.StatisticsCards} ${
				styles[`StatisticsCards__${variant}`]
			} ${className}`}
		>
			<div className="StatisticsCard__image">
				<i className={`fi ${icon}`}></i>
			</div>
			<div className="StatisticsCard__stats">
				<h2>{header}</h2>
				<span>{value}</span>
			</div>
		</div>
	);
};

export default StatisticsCards;
