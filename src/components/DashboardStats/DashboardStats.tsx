import styles from './DashboardStats.module.scss';

interface Props {
	className?: string;
	variant?: string;
}

const DashboardStats = (props: Props) => {
	const { className, variant } = props;

	const statsData = [
		{ icon: 'fi fi-sr-wallet', title: 'Dues', value: 'None' },
		{ icon: 'fi fi-ss-exclamation', title: 'Requests', value: '2' },
		{ icon: 'fi fi-ss-megaphone', title: 'Announcements', value: '10' },
		{ icon: 'fi fi-sr-user-check', title: 'Approvals', value: '1' },
		{ icon: 'fi fi-ss-users-alt', title: 'Tenants', value: '5' },
	];

	return (
		<div
			className={`${styles.DashboardStats} ${
				styles[`DashboardStats__${variant}`]
			} ${className}`}
		>
			{statsData.map((stat, index) => (
				<div key={index} className="DashboardStats__container">
					<span>
						<i className={stat.icon}></i>
					</span>
					<div>
						<h3>{stat.title}</h3>
						<h6>{stat.value}</h6>
					</div>
				</div>
			))}
		</div>
	);
};

export default DashboardStats;
