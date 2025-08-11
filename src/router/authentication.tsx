'use client';
import { useLayoutEffect } from 'react';
import { redirect } from 'next/navigation';

export default function isAuth(Component: any) {
	return function IsAuth(props: any) {
		const auth = localStorage.getItem('token');
		useLayoutEffect(() => {
			if (!auth) {
				return redirect('/login');
			}
		}, []);

		if (typeof window === 'undefined' || !auth) {
			return null;
		}

		return <Component {...props} />;
	};
}
