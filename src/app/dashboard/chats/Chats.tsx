'use client';
import { AnimatePresence, motion } from 'framer-motion';

import ChatWindow from '@components/ChatWindow';
import styles from './Chats.module.scss';

const Chats = () => {
	return (
		<AnimatePresence mode="wait">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ ease: 'easeOut', duration: 0.5 }}
				exit={{ opacity: 0 }}
			>
				<div className={`${styles.Chats}`}>
					<ChatWindow />
				</div>
			</motion.div>
		</AnimatePresence>
	);
};

export default Chats;
