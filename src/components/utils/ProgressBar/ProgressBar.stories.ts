import type { Meta, StoryObj } from '@storybook/react';

import ProgressBar from './ProgressBar';

const meta: Meta<typeof ProgressBar> = {
	title: 'ProgressBar',
	component: ProgressBar,
};

export default meta;

type Story = StoryObj<typeof ProgressBar>;

export const Primary: Story = {
	args: {
		heading: 'Progress Bar',
		percentage: 60,
	},
};
