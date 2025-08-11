'use client';
import { motion } from 'framer-motion';
import Toggle from 'react-toggle';
import { useColorScheme } from 'hooks/useColorScheme';

import 'react-toggle/style.css';
import styles from './Settings.module.scss';

const Settings = () => {
	const { isDark, setIsDark } = useColorScheme();

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ ease: 'easeOut', duration: 0.5 }}
			exit={{ opacity: 0 }}
		>
			<div className={`${styles.Settings}`}>
				<h2>Settings</h2>
				<div className="Settings__appearance">
					<label>Switch Theme</label>
					<Toggle
						icons={false}
						checked={Boolean(isDark)}
						aria-label="Dark mode toggle"
						onChange={({ target }) => setIsDark(target.checked)}
					/>
				</div>
			</div>
		</motion.div>
	);
};

export default Settings;
