'use client';
import { useEffect, useState } from 'react';
import { useAppDispatch } from '@store/hooks';
import { bindActionCreators } from '@reduxjs/toolkit';
import * as apartmentActions from '@store/apartment/actions';
import toast from 'react-hot-toast';
import { Apartment } from 'types/types';

import styles from './ApartmentDetails.module.scss';
import ResidentCard from '@components/ResidentCard';
import ApartmentDetailsCard from '@components/ApartmentDetailsCard';

interface Props {
	className?: string;
	variant?: string;
	apartment: string;
}

const ApartmentDetails = (props: Props) => {
	const { className, variant, apartment } = props;

	const dispatch = useAppDispatch();
	const actions = bindActionCreators(apartmentActions, dispatch);

	const [currentApartment, setCurrentApartment] = useState<Apartment>({
		floor: '',
		apartmentNumber: '',
	});

	const getApartmentDetails = async () => {
		try {
			const match = apartment.match(/^(\d+)([A-Za-z]+)$/);

			if (match) {
				const floor = match[1];
				const apartmentNumber = match[2];
				const res: any = await (
					actions.getOneApartment({
						floor: floor,
						apartmentNumber: apartmentNumber,
					}) as unknown as {
						unwrap: () => unknown;
					}
				).unwrap();

				if (!res?.success) {
					toast.error(res.message);
				} else {
					setCurrentApartment(res.data);
				}
			} else {
				toast.error('Invalid apartment format');
			}
		} catch (err) {
			toast.error('Some error occurred while fetching data');
		}
	};

	useEffect(() => {
		getApartmentDetails();
	}, []);

	return (
		currentApartment?.users && (
			<div
				className={`${styles.ApartmentDetails} ${
					styles[`ApartmentDetails__${variant}`]
				} ${className}`}
			>
				<div className="ApartmentDetails__row">
					<div className="ApartmentDetails__header">
						<h1>
							{currentApartment?.floor}
							{currentApartment?.apartmentNumber}
						</h1>
						<h2>Skyline Kochi</h2>
					</div>
					<div className="ApartmentDetails__residents">
						<h3>RESIDENTS</h3>
						{currentApartment.users.length > 0 ? (
							currentApartment.users.map((user, index) => {
								return <ResidentCard key={index} user={user} />;
							})
						) : (
							<div className="ApartmentDetails__none">
								Uh-oh! No residents found :(
							</div>
						)}
					</div>
				</div>
				<div className="ApartmentDetails__row">
					<ApartmentDetailsCard
						header="Owner"
						content={
							currentApartment?.users[0]?.firstName &&
							currentApartment?.users[0]?.lastName
								? `${currentApartment.users[0].firstName} ${currentApartment.users[0].lastName}`
								: 'Apartment not purchased'
						}
					/>
					<ApartmentDetailsCard
						header="Phone"
						content={
							currentApartment?.users[0]?.phoneNumber
								? currentApartment.users[0].phoneNumber
								: '-'
						}
					/>
					<ApartmentDetailsCard
						header="Email"
						content={
							currentApartment?.users[0]?.email
								? currentApartment.users[0].email
								: '-'
						}
					/>
					<ApartmentDetailsCard header="Area" content="1500 ft" />
					<ApartmentDetailsCard header="Year" content="2008" />
					<ApartmentDetailsCard header="Parking" content="1" />
					<ApartmentDetailsCard header="Interiors" content="D-Life" />
					<ApartmentDetailsCard header="Rent" content="No" />
					<ApartmentDetailsCard
						header="Occupied"
						content={
							currentApartment?.users && currentApartment.users.length > 0
								? 'Yes'
								: 'No'
						}
					/>
				</div>
			</div>
		)
	);
};

export default ApartmentDetails;
