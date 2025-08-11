import React from 'react';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';

import 'styles/globals.scss';
import ProviderWrapper from './provider';

export const metadata: Metadata = {
	title: 'Tribe',
	description: 'Tribe App for Tenant Management',
};

export default function RootLayout({ children }: React.PropsWithChildren) {
	return (
		<ProviderWrapper>
			<Toaster position="bottom-right" />
			{children}
		</ProviderWrapper>
	);
}
