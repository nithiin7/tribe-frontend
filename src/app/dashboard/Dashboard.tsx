'use client';
import { AnimatePresence, motion } from 'framer-motion';
import isAuth from '@router/authentication';
import styles from './Dashboard.module.scss';
import { useRouter } from 'next/navigation';

import ProgressBar from '@components/utils/ProgressBar';
import DashboardHeader from '@components/DashboardHeader';
import DashboardStats from '@components/DashboardStats';
import NextInvoiceCard from '@components/NextInvoiceCard';

const Dashboard = () => {
	const router = useRouter();

	return (
		<div className={`${styles.Dashboard}`}>
			<AnimatePresence mode="wait">
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ ease: 'easeOut', duration: 0.5 }}
					exit={{ opacity: 0 }}
				>
					<div className="Dashboard__analytics">
						<DashboardHeader />
						<DashboardStats />
						<div className="Dashboard__row">
							<NextInvoiceCard
								onClick={() => {
									router.push('/dashboard/maintenance');
								}}
							/>
							<ProgressBar heading="Apartments" percentage={63} />
						</div>
					</div>
				</motion.div>
			</AnimatePresence>
		</div>
	);
};

export default isAuth(Dashboard);
