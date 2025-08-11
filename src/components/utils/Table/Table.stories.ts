import type { Meta, StoryObj } from '@storybook/react';

import Table from './Table';

const meta: Meta<typeof Table> = {
	title: 'Table',
	component: Table,
};

export default meta;

type Story = StoryObj<typeof Table>;

export const Primary: Story = {
	args: {
		tableHeader: 'Table',
		data: [
			{
				name: 'Name 1',
				age: 2,
			},
			{
				name: 'Name 2',
				age: 2,
			},
			{
				name: 'Name 3',
				age: 2,
			},
			{
				name: 'Name 4',
				age: 2,
			},
			{
				name: 'Name 5',
				age: 2,
			},
		],
		columns: [
			{
				header: 'Name',
				accessorKey: 'name',
			},
			{
				header: 'Age',
				accessorKey: 'age',
			},
		],
		page: {
			page: 1,
			perPage: 10,
			totalItems: 10,
			totalPages: 10,
		},
		currentPage: 1,
	},
};
