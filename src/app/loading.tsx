'use client';
import { MutatingDots } from 'react-loader-spinner';

export default function Loading() {
	return (
		<div className="Loader__container">
			<MutatingDots
				visible={true}
				height="100"
				width="100"
				color="var(--color-black)"
				secondaryColor="var(--color-black)"
				radius="12.5"
				ariaLabel="mutating-dots-loading"
				wrapperStyle={{}}
				wrapperClass=""
			/>
		</div>
	);
}
