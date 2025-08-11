'use client';
import { DotLoader } from 'react-spinners';

export default function Loading() {
	return (
		<div className="Loader__container">
			<DotLoader color="var(--color-black)" loading={true} size={100} />
		</div>
	);
}
