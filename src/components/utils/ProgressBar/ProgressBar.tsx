'use client';
import { useEffect } from 'react';

// eslint-disable-next-line @typescript-eslint/no-var-requires
const Progress = require('progressbar.js');

import styles from './ProgressBar.module.scss';

interface Props {
	className?: string;
	variant?: string;
	heading: string;
	percentage: number;
}

const ProgressBar = (props: Props) => {
	const { className, variant, heading, percentage } = props;

	useEffect(() => {
		const bar = new Progress.Path('#fillPath', {
			easing: 'easeInOut',
			duration: 1400,
		});
		bar.set(0);
		setTimeout(() => {
			bar.animate(percentage / 100);
		}, 1000);
	}, []);

	return (
		<div
			className={`${styles.ProgressBar} ${
				styles[`ProgressBar__${variant}`]
			} ${className}`}
		>
			<h3>{heading}</h3>
			<div className="progress" id="progress">
				<svg
					width="130"
					height="130"
					viewBox="0 0 130 130"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<g id="Gauge">
						<path
							id="Background"
							d="M24.3936 104.848C14.0888 94.3508 7.77085 79.9291 8.00636 64.1494C8.47616 32.6727 34.3739 7.53668 65.8506 8.00648C96.854 8.46922 121.531 33.146 121.994 64.1494C122.23 79.9765 115.992 94.393 105.73 104.876"
							stroke="#CBD6E2"
							strokeWidth="16"
							strokeLinecap="round"
						/>
						<path
							id="fillPath"
							d="M24.3936 104.848C14.0888 94.3508 7.77085 79.9291 8.00636 64.1494C8.47616 32.6727 34.3739 7.53668 65.8506 8.00648C96.854 8.46922 121.531 33.146 121.994 64.1494C122.23 79.9765 115.992 94.393 105.73 104.876"
							stroke="#FFC556"
							strokeWidth="16"
							strokeLinecap="round"
						/>
					</g>
				</svg>
				<div className="progress__text">
					<h4>{percentage}</h4>
					<span>00</span>
					<span>100</span>
				</div>
			</div>
		</div>
	);
};

export default ProgressBar;
