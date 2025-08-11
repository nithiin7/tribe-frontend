'use client';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

import styles from './Maintenance.module.scss';
import Card from '@assets/jpgs/money.png';
import Table from '@components/utils/Table';
import Button from '@components/utils/Button';
import NextInvoiceCard from '@components/NextInvoiceCard';

const Maintenance = () => {
	const [currentPage, setCurrentPage] = useState(0);
	const data = [
		{
			amount: '100.25',
			date: 'Aug 12, 2021 at 11:34PM',
			method: 'MasterCard Debit Card',
			status: 'paid',
			invoice: '210984kjsaf',
		},
		{
			amount: '250.00',
			date: 'Aug 12, 2021 at 11:34PM',
			method: 'Visa Credit Card',
			status: 'paid',
			invoice: 'jasfh9812741',
		},
		{
			amount: '75.50',
			date: 'Sep 5, 2021 at 09:45AM',
			method: 'American Express',
			status: 'failed',
			invoice: 'adfkjh1289743',
		},
		{
			amount: '150.75',
			date: 'Oct 20, 2021 at 03:15PM',
			method: 'PayPal',
			status: 'paid',
			invoice: 'asdjfh724819',
		},
		{
			amount: '200.25',
			date: 'Nov 8, 2021 at 08:22AM',
			method: 'Bitcoin',
			status: 'failed',
			invoice: '124sdgrhe',
		},
		{
			amount: '120.80',
			date: 'Dec 15, 2021 at 02:50PM',
			method: 'MasterCard Debit Card',
			status: 'paid',
			invoice: '3254sdfsgd',
		},
		{
			amount: '300.50',
			date: 'Jan 7, 2022 at 06:10PM',
			method: 'Visa Credit Card',
			status: 'paid',
			invoice: '657sdfsgd',
		},
		{
			amount: '50.25',
			date: 'Feb 18, 2022 at 10:30AM',
			method: 'American Express',
			status: 'paid',
			invoice: '210984kjsaf',
		},
		{
			amount: '180.90',
			date: 'Mar 3, 2022 at 04:48PM',
			method: 'PayPal',
			status: 'paid',
			invoice: '345346sdfsdg',
		},
		{
			amount: '90.30',
			date: 'Apr 22, 2022 at 07:12AM',
			method: 'Bitcoin',
			status: 'paid',
			invoice: '210984kjsaf',
		},
	];
	const columns = useMemo(
		() => [
			{
				header: 'Amount',
				accessorKey: 'amount',
				cell: ({ row }: { row: any }) => <div>${row.original.amount}</div>,
				size: 50,
			},
			{
				header: 'Date',
				accessorFn: (row: any) => `${row.date}`,
				size: 250,
			},
			{
				header: 'Payment Method',
				accessorFn: (row: any) => `${row.method}`,
				size: 150,
			},
			{
				header: 'Status',
				accessorKey: 'status',
				cell: ({ row }: { row: any }) => (
					<div
						className={`Table__Status ${
							row.original.status == 'paid'
								? 'Table__Status--paid'
								: 'Table__Status--unpaid'
						}`}
					>
						{row.original.status == 'paid' ? 'Paid' : 'Failed'}
					</div>
				),
				size: 100,
			},
			{
				header: 'Invoice ID',
				accessorFn: (row: any) => `${row.invoice}`,
				size: 150,
			},
		],
		[]
	);

	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			transition={{ ease: 'easeOut', duration: 0.5 }}
			exit={{ opacity: 0 }}
		>
			<div className={`${styles.Maintenance}`}>
				<div className="Maintenance__row">
					<div className="Maintenance__invoice">
						<h3>Maintenance</h3>
						<span>All paid!</span>
						<div className="Invoice__status">
							<i className="fi fi-ss-badge-check"></i>
						</div>
					</div>
					<NextInvoiceCard onClick={() => {}} />
					<div className="Maintenance__payment">
						<h3>Payment Method</h3>
						<div className="Maintenance__Card">
							<Image src={Card} alt="master-card" width={100} height={100} />
							<span>**** **** **** 6521</span>
						</div>
						<div className="Card__details">
							Name on Card: <span>Nithin</span>
							<br />
							Expiration Date: <span>8/21</span>
							<div className="Card__footer">
								<Button type="button" label="Change Card" />
								<i className="fi fi-rr-trash"></i>
							</div>
						</div>
					</div>
				</div>
				<div className="Maintenance__row">
					<div className="Maintenance__table">
						<Table
							data={data}
							columns={columns}
							tableHeader="Recent Invoices"
							onChangeSearch={(e: React.ChangeEvent<HTMLInputElement>) => {
								console.log(e);
							}}
							currentPage={currentPage}
							setCurrentPage={setCurrentPage}
						/>
					</div>
				</div>
			</div>
		</motion.div>
	);
};

export default Maintenance;
