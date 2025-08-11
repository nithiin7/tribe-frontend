import type { Meta, StoryObj } from '@storybook/react';

import StatisticsCards from './StatisticsCards';

const meta: Meta<typeof StatisticsCards> = {
	title: 'StatisticsCards',
	component: StatisticsCards,
};

export default meta;

type Story = StoryObj<typeof StatisticsCards>;

export const Primary: Story = {
	args: {},
};
