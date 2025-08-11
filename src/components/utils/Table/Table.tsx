'use client';
import {
	flexRender,
	getCoreRowModel,
	getPaginationRowModel,
	useReactTable,
} from '@tanstack/react-table';

import styles from './Table.module.scss';
import { Page } from 'types';

import SearchInput from '../SearchInput';

interface Props {
	className?: string;
	variant?: string;
	data: any;
	columns: any;
	tableHeader: string;
	onChangeSearch: (e: React.ChangeEvent<HTMLInputElement>) => void;
	page?: Page;
	currentPage?: number;
	setCurrentPage?: (arg: number) => void;
	onLoadNextPage?: (arg: number) => void;
	onLoadPrevPage?: (arg: number) => void;
	onClickRefresh?: () => void;
}

const Table = (props: Props) => {
	const {
		className,
		variant,
		data,
		columns,
		tableHeader,
		onChangeSearch,
		page,
		currentPage,
		setCurrentPage,
		onLoadNextPage,
		onLoadPrevPage,
		onClickRefresh,
	} = props;

	const table = useReactTable({
		data,
		columns,
		getCoreRowModel: getCoreRowModel(),
		getPaginationRowModel: getPaginationRowModel(),
		getRowId: (row: any) => row.id,
	});

	if (!data || !columns) {
		return (
			<div
				className={`${styles.Table} ${
					styles[`Table__${variant}`]
				} ${className}`}
			>
				<div className={'Table__container'}>
					<div className="Table__search">
						<span>{tableHeader}</span>
						<div className="search__container">
							<SearchInput placeholder={'Search'} onChange={onChangeSearch} />
						</div>
					</div>
					<table>
						<tbody>
							<tr className="Table__null">
								<td>
									<span>No rows found</span>
								</td>
							</tr>
						</tbody>
					</table>
					<div className="Table__footer">
						<div className="footer__details">Showing 0 - 0 of 0</div>
						<div className="footer__pagination">
							<i className="fi fi-sr-angle-small-left"></i>
							<input type="number" value={1} />
							<i className="fi fi-sr-angle-small-right"></i>
						</div>
						<div className="footer__options">
							<i className="fi fi-sr-download"></i>
							<i className="fi fi-br-rotate-right"></i>
						</div>
					</div>
				</div>
			</div>
		);
	}

	const perPage = page?.perPage || 0;
	const totalItems = page?.totalItems || 0;
	const totalPages = page?.totalPages || 1;

	const firstItemInPage = (currentPage! - 1) * perPage + 1;
	const itemsInPage = Math.min(currentPage! * perPage, totalItems);

	const handleNextPage = () => {
		if (currentPage! < totalPages) {
			setCurrentPage?.(currentPage! + 1);
			if (onLoadNextPage) {
				onLoadNextPage(currentPage! + 1);
			}
		}
	};

	const handlePrevPage = () => {
		if (currentPage! > 1) {
			setCurrentPage?.(currentPage! - 1);
			if (onLoadPrevPage) {
				onLoadPrevPage(currentPage! - 1);
			}
		}
	};

	return (
		<div
			className={`${styles.Table} ${styles[`Table__${variant}`]} ${className}`}
		>
			<div className={'Table__container'}>
				<div className="Table__search">
					<span>{tableHeader}</span>
					<div className="search__container">
						<SearchInput placeholder={'Search'} onChange={onChangeSearch} />
					</div>
				</div>
				<table>
					<thead>
						{table.getHeaderGroups().map((headerGroup) => (
							<tr key={headerGroup.id}>
								{headerGroup.headers.map((header) => (
									<th
										key={header.id}
										{...{
											style: {
												minWidth: header.getSize(),
											},
										}}
									>
										{flexRender(
											header.column.columnDef.header,
											header.getContext()
										)}
									</th>
								))}
							</tr>
						))}
					</thead>
					<tbody>
						{table.getRowModel().rows?.length === 0 ? (
							<tr className="Table__null">
								<td colSpan={columns.length}>
									<span>No rows found</span>
								</td>
							</tr>
						) : (
							table.getRowModel().rows?.map((row) => (
								<tr
									key={row.id}
									className={row.getIsSelected() ? 'active' : ''}
								>
									{row.getVisibleCells()?.map((cell) => (
										<td
											key={cell.id}
											{...{
												style: {
													width: cell.column.getSize(),
												},
											}}
										>
											{flexRender(
												cell.column.columnDef.cell,
												cell.getContext()
											)}
										</td>
									))}
								</tr>
							))
						)}
					</tbody>
				</table>
				<div className="Table__footer">
					<div className="footer__details">
						{table.getRowModel().rows?.length === 0
							? 'Showing 0 - 0 of 0'
							: `Showing ${firstItemInPage}-${itemsInPage} of ${totalItems}`}
					</div>
					<div className="footer__pagination">
						<i
							className="fi fi-sr-angle-small-left"
							onClick={handlePrevPage}
						></i>
						<input
							type="number"
							value={currentPage}
							onChange={(e) => {
								const page = e.target.value ? Number(e.target.value) - 1 : 0;
								table.setPageIndex(page);
							}}
							readOnly
						/>
						<i
							className="fi fi-sr-angle-small-right"
							onClick={handleNextPage}
						></i>
					</div>
					<div className="footer__options">
						<i className="fi fi-sr-download"></i>
						<i className="fi fi-br-rotate-right" onClick={onClickRefresh}></i>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Table;
