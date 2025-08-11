import type { Meta, StoryObj } from '@storybook/react';

import ResidentCard from './ResidentCard';

const meta: Meta<typeof ResidentCard> = {
	title: 'ResidentCard',
	component: ResidentCard,
};

export default meta;

type Story = StoryObj<typeof ResidentCard>;

export const Primary: Story = {
	args: {},
};
