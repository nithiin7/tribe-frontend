import { SyntheticEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import styles from './Modal.module.scss';

interface Props {
	className?: string;
	variant?: string;
	children: any;
	isOpen: boolean | null | number;
	onClose: () => void;
	heading?: string;
	subHeading?: string;
}

const Modal = (props: Props) => {
	const { className, variant, children, isOpen, onClose, heading, subHeading } =
		props;

	const handleClickOutside = (e: SyntheticEvent) => {
		if (e.target === e.currentTarget) {
			onClose();
		}
	};

	const modalVariants = {
		hidden: { opacity: 0, scale: 0.8 },
		visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
	};

	if (!isOpen) return null;

	return (
		<AnimatePresence>
			{isOpen && (
				<motion.div
					className={`${styles.Modal} ${
						styles[`Modal__${variant}`]
					} ${className}`}
					onClick={handleClickOutside}
				>
					<motion.div
						className="Modal__content"
						initial="hidden"
						animate="visible"
						exit="hidden"
						variants={modalVariants}
					>
						<div className="Modal__header">
							<h3>{heading}</h3>
							<button onClick={onClose}>
								<i className="fi fi-sr-cross-small"></i>
							</button>
						</div>
						{subHeading && (
							<div className="Modal__subheading">{subHeading}</div>
						)}
						{children}
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default Modal;
