import { useEffect, useMemo, useState } from 'react';
import { useMediaQuery } from 'react-responsive';

export function useColorScheme() {
	const systemPrefersDark = useMediaQuery(
		{
			query: '(prefers-color-scheme: dark)',
		},
		undefined
	);

	const [isDark, setIsDark] = useState<boolean | undefined>(() => {
		if (typeof window !== 'undefined') {
			const stored = localStorage.getItem('colorScheme');
			if (stored !== null) {
				return stored === 'true';
			}
		}
		return undefined;
	});

	useEffect(() => {
		if (typeof window !== 'undefined' && isDark !== undefined) {
			localStorage.setItem('colorScheme', isDark.toString());
		}
	}, [isDark]);

	const value = useMemo(
		() => (isDark === undefined ? !!systemPrefersDark : isDark),
		[isDark, systemPrefersDark]
	);

	useEffect(() => {
		if (value) {
			document.body.classList.add('dark');
		} else {
			document.body.classList.remove('dark');
		}
	}, [value]);

	return {
		isDark: value,
		setIsDark,
	};
}
