'use client';
import Button from '@components/utils/Button';
import styles from './NextInvoiceCard.module.scss';

interface Props {
	className?: string;
	variant?: string;
	onClick: () => void;
}

const NextInvoiceCard = (props: Props) => {
	const { className, variant, onClick } = props;
	return (
		<div
			className={`${styles.NextInvoiceCard} ${
				styles[`NextInvoiceCard__${variant}`]
			} ${className}`}
		>
			<div className="NextInvoice__header">
				<h3>Next Invoice</h3>
				<span className="NextInvoice__price">$20.00</span>
			</div>
			<div className="NextInvoice__container">
				<div className="NextInvoice__details">
					Next Invoice Date: <span>20th April 2024</span>
					<br />
					Fine: <span>$1.00</span>
				</div>
			</div>
			<Button type="button" label="Pay Now" onClick={onClick} />
		</div>
	);
};

export default NextInvoiceCard;
