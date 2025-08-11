'use client';
import { useEffect, useMemo, useState } from 'react';
import { bindActionCreators } from '@reduxjs/toolkit';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import * as apartmentActions from '@store/apartment/actions';

import styles from './Apartments.module.scss';

import Table from '@components/utils/Table';
import Checkbox from '@components/utils/Checkbox';
import Button from '@components/utils/Button';
import CreateApartmentModal from '@components/modals/CreateApartmentModal';
import StatisticsCards from '@components/StatisticsCards';

const Apartments = () => {
	const dispatch = useAppDispatch();
	const actions = bindActionCreators(apartmentActions, dispatch);

	const router = useRouter();

	const { ApartmentList } = useAppSelector((state) => state.apartment);

	const [searchText, setSearchText] = useState<string>('');
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [isModalOpen, setIsModalOpen] = useState(false);

	const openModal = () => {
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
	};

	const columns = useMemo(
		() => [
			{
				id: 'select',
				header: ({ table }: { table: any }) => (
					<Checkbox
						{...{
							checked: table.getIsAllRowsSelected(),
							indeterminate: table.getIsSomeRowsSelected(),
							onChange: table.getToggleAllRowsSelectedHandler(),
						}}
					/>
				),
				cell: ({ row }: { row: any }) => (
					<Checkbox
						{...{
							checked: row.getIsSelected(),
							disabled: !row.getCanSelect(),
							indeterminate: row.getIsSomeSelected(),
							onChange: row.getToggleSelectedHandler(),
						}}
					/>
				),
				size: 20,
			},
			{
				header: 'Apartment',
				accessorFn: (row: any) => `${row.floor} ${row.apartment_number}`,
				size: 50,
			},
			{
				header: 'Status',
				accessorKey: 'users',
				cell: ({ row }: { row: any }) => (
					<div
						className={`Table__Status ${
							row.original.users[0]
								? 'Table__Status--occupied'
								: 'Table__Status--unoccupied'
						}`}
					>
						{row.original.users[0] ? 'Occupied' : 'Unoccupied'}
					</div>
				),
				size: 50,
			},
			{
				header: 'Owner',
				accessorFn: (row: any) => {
					const owner = row?.users[0];
					if (owner) {
						return `${owner.first_name} ${owner.last_name}`;
					} else {
						return '';
					}
				},
				size: 250,
			},
			{
				header: 'Email',
				accessorFn: (row: any) => {
					const owner = row?.users[0];
					return owner ? owner.email : '';
				},
				size: 250,
			},
			{
				header: 'Phone Number',
				accessorFn: (row: any) => {
					const owner = row?.users[0];
					return owner ? owner.phone_number : '';
				},
				size: 150,
			},
			{
				header: '',
				accessorKey: 'id',
				cell: ({ row }: { row: any }) => (
					<div
						className="Table__Details"
						onClick={() => handleDetailsClick(row.original)}
					>
						Details
					</div>
				),
				size: 80,
			},
		],
		[]
	);

	const getApartmentData = async (page?: number, keyword?: string) => {
		page = page ?? 1;
		keyword = keyword ?? '';
		try {
			const res: any = await (
				actions.listApartments({ page: page, keyword: keyword }) as unknown as {
					unwrap: () => unknown;
				}
			).unwrap();

			if (!res?.success) {
				toast.error(res.message);
			}
		} catch (err) {
			toast.error('Some error occurred while fetching data');
		}
	};

	const handleDetailsClick = (apartment: {
		floor: number;
		apartment_number: string;
	}) => {
		router.push(
			`/dashboard/apartments/${apartment.floor}${apartment.apartment_number}`
		);
	};

	const searchApartment = async (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchText(e.target?.value);
	};

	useEffect(() => {
		const delay = 500;
		const debounce = setTimeout(() => {
			if (searchText !== null) {
				getApartmentData(1, searchText);
			}
		}, delay);
		return () => {
			clearTimeout(debounce);
		};
	}, [searchText]);

	useEffect(() => {
		getApartmentData();
	}, []);

	return (
		<div className={`${styles.Apartments}`}>
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ ease: 'easeOut', duration: 0.5 }}
				exit={{ opacity: 0 }}
			>
				<div className="Apartment__statistics">
					<StatisticsCards
						header="Residents"
						value="140"
						icon="fi-rr-users-alt"
					/>
					<StatisticsCards
						header="Apartments"
						value="46"
						icon="fi-rr-apartment"
					/>
					<StatisticsCards header="Occupied" value="2" icon="fi-ss-apartment" />
					<StatisticsCards
						header="Unoccupied"
						value="44"
						icon="fi-rr-apartment"
					/>
					<StatisticsCards
						header="On Rent"
						value="0"
						icon="fi-rr-rent-signal"
					/>
				</div>
				<div className="Apartments__create">
					<Button label="+ Add" type="button" onClick={openModal} />
				</div>
				<div className="Apartments__Table">
					<Table
						data={ApartmentList?.data}
						columns={columns}
						tableHeader="Apartments"
						onChangeSearch={(e: React.ChangeEvent<HTMLInputElement>) =>
							searchApartment(e)
						}
						page={ApartmentList}
						currentPage={currentPage}
						setCurrentPage={setCurrentPage}
						onLoadNextPage={(nextPage) => {
							getApartmentData(nextPage);
						}}
						onLoadPrevPage={(prevPage) => {
							getApartmentData(prevPage);
						}}
						onClickRefresh={() => {
							getApartmentData(1, searchText!);
						}}
					/>
				</div>
			</motion.div>
			<CreateApartmentModal
				isModalOpen={isModalOpen}
				closeModal={closeModal}
				getApartmentData={getApartmentData}
			/>
		</div>
	);
};

export default Apartments;
