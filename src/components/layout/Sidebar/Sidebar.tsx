'use client';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '@store/hooks';
import { clearPersistData } from '@store/auth';
import { store } from '@store/store';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import isAuth from '@router/authentication';
import { persistStore } from 'redux-persist';
import toast from 'react-hot-toast';

import styles from './Sidebar.module.scss';

import Logo from '@assets/icons/logo.png';

interface Props {
	className?: string;
	variant?: string;
	isExpanded?: boolean;
	openSidebar?: () => void;
}

const Sidebar = (props: Props) => {
	const { className, variant, isExpanded, openSidebar } = props;

	const [currentPage, setCurrentPage] = useState<string>('/dashboard');
	const [loading, setLoading] = useState<boolean>(true);

	const router = useRouter();
	const pathname = usePathname();
	const dispatch = useAppDispatch();

	const menuItems = [
		{
			id: 1,
			icon: 'fi fi-sr-house-blank',
			name: 'dashboard',
			title: 'Dashboard',
		},
		{
			id: 2,
			icon: 'fi fi-sr-exclamation',
			name: 'dashboard/notice',
			title: 'Notice Board',
		},
		{
			id: 3,
			icon: 'fi fi-ss-apartment',
			name: 'dashboard/apartments',
			title: 'Apartments',
		},
		{
			id: 4,
			icon: 'fi fi-sr-newspaper',
			name: 'dashboard/reports',
			title: 'Reports',
		},
		{
			id: 5,
			icon: 'fi fi-ss-manhole',
			name: 'dashboard/maintenance',
			title: 'Maintenance',
		},
		{
			id: 6,
			icon: 'fi fi-sr-messages',
			name: 'dashboard/chats',
			title: 'Chats',
		},
	];

	const logout = () => {
		persistStore(store).purge();
		dispatch(clearPersistData());
		localStorage.removeItem('token');
		localStorage.clear();
		toast.success('Logged out successfully');
		router.push('/login');
	};

	useEffect(() => {
		setCurrentPage(pathname);
	}, [pathname]);

	useEffect(() => {
		const timeout = setTimeout(() => {
			setLoading(false);
		}, 300);
		return () => clearTimeout(timeout);
	}, []);

	return (
		<div
			className={
				isExpanded
					? `${styles.Sidebar} ${styles['Sidebar--open']}`
					: `${styles.Sidebar} ${styles['Sidebar--closed']} ${
							styles[`Sidebar__${variant}`]
						} ${className}`
			}
		>
			<div className={styles.Sidebar__nav}>
				<div className={styles.Sidebar__container}>
					<div className={styles.Sidebar__logo}>
						<Image src={Logo} alt="Logo" height={50} width={50} quality={100} />
						{isExpanded && <span>Tribe</span>}
					</div>
				</div>
				<button
					className={styles.Sidebar__open}
					onClick={() => {
						openSidebar?.();
					}}
				>
					{isExpanded ? (
						<i className="fi fi-sr-angle-circle-left"></i>
					) : (
						<i className="fi fi-sr-angle-circle-right"></i>
					)}
				</button>
				{isExpanded && (
					<span className={styles.Sidebar__subMenu}>MAIN MENU</span>
				)}
				<ul>
					<AnimatePresence>
						{!loading &&
							menuItems.map((item, index) => (
								<motion.li
									key={item.id}
									className={`${
										currentPage === `/${item.name}`
											? styles.Sidebar__active
											: ''
									}`}
									initial={{ opacity: 0, x: -20 }}
									animate={{ opacity: 1, x: 0 }}
									exit={{ opacity: 0, x: -20 }}
									transition={{ duration: 0.3, delay: index * 0.1 }}
								>
									<Link href={`/${item.name}`}>
										<i className={`fi ${item.icon}`}></i>
										{isExpanded && <span>{item.title}</span>}
									</Link>
								</motion.li>
							))}
					</AnimatePresence>
				</ul>
			</div>
			<div className={styles.Sidebar__footer}>
				<ul>
					<motion.li
						className={`${
							currentPage === '/dashboard/settings'
								? styles.Sidebar__activeColor
								: ''
						}`}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.3, delay: menuItems.length * 0.1 }}
					>
						<Link href={'/dashboard/settings'}>
							<i className="fi fi-ss-settings"></i>
							{isExpanded && <span>Settings</span>}
						</Link>
					</motion.li>
					<motion.li
						onClick={() => {
							logout();
						}}
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						exit={{ opacity: 0, x: -20 }}
						transition={{ duration: 0.3, delay: (menuItems.length + 1) * 0.1 }}
					>
						<i className="fi fi-sr-leave"></i>
						{isExpanded && <span>Logout</span>}
					</motion.li>
				</ul>
			</div>
		</div>
	);
};

export default isAuth(Sidebar);
