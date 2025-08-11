import { Notification } from 'types/types';

import Modal from '@components/utils/Modal';
import News from '@assets/icons/news.png';
import styles from './NoticeDetailsModal.module.scss';
import Image from 'next/image';

interface Props {
	className?: string;
	variant?: string;
	isModalOpen: number | null;
	closeModal: () => void;
	notification: Notification | undefined;
}

const NoticeDetailsModal = (props: Props) => {
	const { className, variant, isModalOpen, closeModal, notification } = props;

	return (
		<div
			className={`${styles.NoticeDetailsModal} ${
				styles[`NoticeDetailsModal__${variant}`]
			} ${className}`}
		>
			<Modal
				isOpen={isModalOpen}
				onClose={closeModal}
				heading={notification?.title}
			>
				<div className="NoticeDetails__header">
					<Image src={News} alt="News Icon" height={100} width={100} />
				</div>
				<div className="NoticeDetails__container">{notification?.content}</div>
			</Modal>
		</div>
	);
};

export default NoticeDetailsModal;
