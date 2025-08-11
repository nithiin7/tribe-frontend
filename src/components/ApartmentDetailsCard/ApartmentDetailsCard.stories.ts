import type { Meta, StoryObj } from '@storybook/react';

import ApartmentDetailsCard from './ApartmentDetailsCard';

const meta: Meta<typeof ApartmentDetailsCard> = {
	title: 'ApartmentDetailsCard',
	component: ApartmentDetailsCard,
};

export default meta;

type Story = StoryObj<typeof ApartmentDetailsCard>;

export const Primary: Story = {
	args: {},
};
