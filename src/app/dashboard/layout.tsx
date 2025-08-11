'use client';
import React, { useState } from 'react';
import { usePathname } from 'next/navigation';

import SocketWrapper from './socket';
import Sidebar from '@components/layout/Sidebar';
import Navbar from '@components/layout/Navbar';

export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const router = usePathname();
	const [isExpanded, setIsExpanded] = useState<boolean>(true);

	const disableNavbar = ['/dashboard/profile', '/dashboard/chats'];

	const openSidebar = () => {
		setIsExpanded(!isExpanded);
	};

	return (
		<SocketWrapper>
			<main className={isExpanded ? 'container' : 'container--open'}>
				<Sidebar isExpanded={isExpanded} openSidebar={openSidebar} />
				{!disableNavbar.includes(router) ? <Navbar /> : null}
				{children}
			</main>
		</SocketWrapper>
	);
}
