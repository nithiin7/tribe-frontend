import Image from 'next/image';

import styles from './ResidentCard.module.scss';
import Avatar from '@assets/jpgs/avatar.jpg';
import { User } from 'types/types';

interface Props {
	className?: string;
	variant?: string;
	user: User;
}

const ResidentCard = (props: Props) => {
	const { className, variant, user } = props;

	return (
		<div
			className={`${styles.ResidentCard} ${
				styles[`ResidentCard__${variant}`]
			} ${className}`}
		>
			<div className="ResidentCard__details">
				<Image src={Avatar} alt="Avatar" height={60} width={60} />
				<span>
					{user.firstName} {user.lastName}
				</span>
			</div>
			<div className="ResidentCard__contact">
				<a href={`tel:${user.phoneNumber}`}>
					<i className="fi fi-rr-phone-call"></i>
				</a>
				<a href={`mailto:${user.email}`}>
					<i className="fi fi-br-envelope"></i>
				</a>
			</div>
		</div>
	);
};

export default ResidentCard;
