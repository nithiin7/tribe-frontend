'use client';
import { MutatingDots } from 'react-loader-spinner';

export default function Loading() {
	return (
		<div className="Loader__container Loader__container--dashboard">
			<MutatingDots
				visible={true}
				height="100"
				width="100"
				color="#000000"
				secondaryColor="#000000"
				radius="12.5"
				ariaLabel="mutating-dots-loading"
				wrapperStyle={{}}
				wrapperClass=""
			/>
		</div>
	);
}
