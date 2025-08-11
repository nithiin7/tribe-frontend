import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import styles from './Navbar.module.scss';
import Profile from '@assets/jpgs/profile-image.jpg';
import SearchInput from '@components/utils/SearchInput';

interface Props {
	className?: string;
	variant?: string;
}

interface Notification {
	content: string;
	time: string;
}

const Navbar = (props: Props) => {
	const { className, variant } = props;

	const [isOpen, setIsOpen] = useState<boolean>(false);
	const [searchQuery, setSearchQuery] = useState<string>('');
	const [searchResults, setSearchResults] = useState([{ name: '', route: '' }]);
	const [selectedItem, setSelectedItem] = useState(0);

	const notifications: Notification[] = [
		{ content: 'Welcome to Tribe', time: 'few moments ago' },
		{ content: 'Rent is due today', time: '5 mins ago' },
		{ content: 'Your request is approved', time: '10 mins ago' },
		{ content: 'Test Notification', time: '22 mins ago' },
	];

	const pages = [
		{ name: 'Dashboard', route: '/dashboard' },
		{ name: 'Apartment', route: '/dashboard/apartments' },
		{ name: 'Reports', route: '/dashboard/reports' },
		{ name: 'Maintenance', route: '/dashboard/maintenance' },
		{ name: 'Chats', route: '/dashboard/chats' },
		{ name: 'Settings', route: '/dashboard/settings' },
		{ name: 'Profile', route: '/dashboard/profiles' },
	];

	const handleSearch = (query: string) => {
		const filteredResults = pages.filter((page) =>
			page.name.toLowerCase().includes(query.toLowerCase())
		);
		setSearchResults(filteredResults);
	};

	const handleKeyDown = (e: KeyboardEvent) => {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			setSelectedItem((prev) =>
				prev < searchResults.length - 1 ? prev + 1 : 0
			);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			setSelectedItem((prev) =>
				prev > 0 ? prev - 1 : searchResults.length - 1
			);
		} else if (e.key === 'Enter' && searchResults.length > 0) {
			e.preventDefault();
			const selectedPage = searchResults[selectedItem];
			window.location.href = selectedPage.route;
		}
	};

	useEffect(() => {
		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [searchResults, selectedItem]);

	return (
		<div
			className={`${styles.Navbar} ${
				styles[`Navbar__${variant}`]
			} ${className}`}
		>
			<div className="Navbar__search">
				<SearchInput
					placeholder="Search"
					variant="secondary"
					onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
						const query = e.target.value;
						setSearchQuery(query);
						handleSearch(query);
					}}
				/>
				{searchQuery && searchResults.length > 0 && (
					<div className="Navbar__search-dropdown">
						<ul>
							{searchResults.map((page, index: number) => (
								<li
									key={index}
									className={index === selectedItem ? 'selected' : ''}
								>
									<Link href={page.route}>{page.name}</Link>
								</li>
							))}
						</ul>
					</div>
				)}
			</div>
			<div className="Navbar__row">
				<div
					className="Navbar__notification"
					onClick={() => setIsOpen(!isOpen)}
				>
					<i className="fi fi-ss-bell"></i>
					<span className="Notification__count">4</span>
					<div className="Notification__container">
						<AnimatePresence>
							{isOpen && (
								<motion.div
									key="notificationContainer"
									initial={{ height: 0, opacity: 0 }}
									animate={{ height: 'auto', opacity: 1 }}
									exit={{ height: 0, opacity: 0 }}
									transition={{ duration: 0.3 }}
								>
									{notifications.map((notification, index) => (
										<motion.div
											key={index}
											initial={{ opacity: 0, y: 10 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -10 }}
											transition={{ duration: 0.3, delay: index * 0.1 }}
										>
											<div className="Notification__item">
												<div className="Notification__content">
													<h5>{notification.content}</h5>
													<span>{notification.time}</span>
												</div>
												<span className="Notification__unread"></span>
											</div>
										</motion.div>
									))}
								</motion.div>
							)}
						</AnimatePresence>
					</div>
				</div>
				<div className="Navbar__user">
					<Link href="/dashboard/profile">
						<Image
							src={Profile}
							alt="Placeholder profile photo"
							height={50}
							width={50}
						/>
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
