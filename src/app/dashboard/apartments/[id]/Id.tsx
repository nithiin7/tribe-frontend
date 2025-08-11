'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

import styles from './Id.module.scss';
import ApartmentDetails from '@components/ApartmentDetails';

export default function Page({ params }: { params: { id: string } }) {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ ease: 'easeOut', duration: 0.5 }}
			exit={{ opacity: 0 }}
		>
			<div className={`${styles.Id}`}>
				<div className="Details__container">
					<div className="Details__header">
						<Link href="/dashboard/apartments">
							<i className="fi fi-sr-angle-small-left"></i>
							<span>Apartments</span>
						</Link>
					</div>
					<ApartmentDetails apartment={params.id} />
				</div>
			</div>
		</motion.div>
	);
}
