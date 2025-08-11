'use client';
import Image from 'next/image';
import { useAppSelector } from '@store/hooks';
import { motion } from 'framer-motion';

import styles from './Profile.module.scss';

import coverImage from '@assets/jpgs/cover-image.jpg';
import profileImage from '@assets/jpgs/profile-image.jpg';
import Button from '@components/utils/Button';

const Profile = () => {
	const { firstName, lastName, email } = useAppSelector(
		(state) => state.auth.user
	);

	return (
		<div className={`${styles.Profile}`}>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ ease: 'easeOut', duration: 0.5 }}
				exit={{ opacity: 0 }}
			>
				<div className="cover-image">
					<Image
						src={coverImage}
						alt="Placeholder profile photo"
						height={1000}
						width={1000}
					/>
				</div>
				<div className="profile-container">
					<Image
						src={profileImage}
						alt="Placeholder profile photo"
						height={200}
						width={200}
					/>
					<div className="profile-wrapper">
						<div className="profile-Details">
							<h1>
								{firstName} {lastName}
							</h1>
							<p>{email}</p>
						</div>
						<div className="edit-btn">
							<Button type="submit" label="Edit Profile" variant="full-width" />
						</div>
					</div>
				</div>
			</motion.div>
		</div>
	);
};

export default Profile;
