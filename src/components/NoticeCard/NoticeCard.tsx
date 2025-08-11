'use client';
import { useState } from 'react';

import NoticeDetailsModal from '@components/modals/NoticeDetailsModal';
import styles from './NoticeCard.module.scss';
import { Notification } from 'types/types';

interface Props {
	className?: string;
	variant?: string;
	header?: string;
}

const NoticeCard = (props: Props) => {
	const { className, variant, header } = props;

	const [isModalOpen, setIsModalOpen] = useState<number | null>(null);

	const openModal = (id: number) => {
		setIsModalOpen(id);
	};

	const closeModal = () => {
		setIsModalOpen(null);
	};

	const notificationsData: Notification[] = [
		{
			id: 1,
			icon: 'fi-ss-newspaper',
			title: 'Welcome to Tribe',
			content:
				'Welcome to Tribe! The best Dashboard App for everything related to your apartment!',
		},
		{
			id: 2,
			icon: 'fi-ss-newspaper',
			title: 'Rent is due to today',
			content:
				'Your rent is due. Pay the rent before 10th March to avoid any fines',
		},
		{
			id: 3,
			icon: 'fi-ss-newspaper',
			title: 'Your request is approved',
			content: 'Your guest request for Jain is approved by the admin',
		},
		{
			id: 4,
			icon: 'fi-ss-newspaper',
			title: 'Test Notification',
			content:
				'This is a test notification to test the usage of Notice Boards in the app',
		},
	];

	return (
		<div
			className={`${styles.NoticeCard} ${
				styles[`NoticeCard__${variant}`]
			} ${className}`}
		>
			<div className="NoticeCard__listing">
				<h4 className="NoticeCard__subheader">{header}</h4>
				{notificationsData.map((notification) => (
					<div key={notification.id} className="NoticeCard__item">
						<div className="NoticeCard__flex">
							<i className={`fi ${notification.icon}`}></i>
							<div className="NoticeCard__content">
								<h4>{notification.title}</h4>
								<span>{notification.content}</span>
							</div>
						</div>
						<span
							className="NoticeCard__view"
							onClick={() => openModal(notification.id)}
						>
							View
						</span>
					</div>
				))}
			</div>
			{isModalOpen !== null && (
				<NoticeDetailsModal
					isModalOpen={isModalOpen}
					closeModal={closeModal}
					notification={notificationsData?.find(
						(notification) => notification.id === isModalOpen
					)}
				/>
			)}
		</div>
	);
};

export default NoticeCard;
