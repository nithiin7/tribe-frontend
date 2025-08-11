'use client';
import { DotLoader } from 'react-spinners';

export default function Loading() {
	return (
		<div className="Loader__container Loader__container--dashboard">
			<DotLoader color="#000000" loading={true} size={100} />
		</div>
	);
}
