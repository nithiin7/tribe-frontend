import { useAppSelector } from '@store/hooks';

import styles from './DashboardHeader.module.scss';

interface Props {
	className?: string;
	variant?: string;
}

const DashboardHeader = (props: Props) => {
	const { className, variant } = props;

	const { firstName } = useAppSelector((state) => state.auth.user);

	const currentDate = new Date();

	const formattedDate = currentDate.toLocaleDateString('en-US', {
		day: 'numeric',
		month: 'short',
		year: 'numeric',
	});

	return (
		<div
			className={`${styles.DashboardHeader} ${
				styles[`DashboardHeader__${variant}`]
			} ${className}`}
		>
			<div className="DashboardHeader__details">
				<h1>Hello, {firstName}</h1>
				<h3>Track all your metrix in the dashboard</h3>
			</div>
			<div className="DashboardHeader__date">
				<span>{formattedDate}</span>
				<div className="date__calendar">
					<i className="fi fi-sr-calendar-minus"></i>
				</div>
			</div>
		</div>
	);
};

export default DashboardHeader;
