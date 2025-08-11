'use client';
import { motion } from 'framer-motion';

import Button from '@components/utils/Button';
import styles from './Notice.module.scss';
import NoticeCard from '@components/NoticeCard';

const Notice = () => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ ease: 'easeOut', duration: 0.5 }}
			exit={{ opacity: 0 }}
		>
			<div className={`${styles.Notice}`}>
				<div className="Notice__header">
					<div className="Notice__headings">
						<h2>Notifications</h2>
						<h5>You have 4 notifications to go through</h5>
					</div>
					<div className="Notice__button">
						<Button type="button" label="Mark all as Read" />
					</div>
				</div>
				<NoticeCard header="Today" />
			</div>
		</motion.div>
	);
};

export default Notice;
