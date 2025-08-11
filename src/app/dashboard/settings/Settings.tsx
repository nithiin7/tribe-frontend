'use client';
import { motion } from 'framer-motion';
import { useColorScheme } from 'hooks/useColorScheme';
import Switch from 'react-switch';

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
					<Switch
						checked={Boolean(isDark)}
						onChange={setIsDark}
						aria-label="Dark mode toggle"
						onColor="#86d3ff"
						offColor="#bfbfbf"
						handleDiameter={20}
						uncheckedIcon={false}
						checkedIcon={false}
						boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
						activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)"
						height={24}
						width={48}
					/>
				</div>
			</div>
		</motion.div>
	);
};

export default Settings;
