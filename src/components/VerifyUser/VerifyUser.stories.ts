import type { Meta, StoryObj } from '@storybook/react';

import VerifyUser from './VerifyUser';

const meta: Meta<typeof VerifyUser> = {
	title: 'VerifyUser',
	component: VerifyUser,
};

export default meta;

type Story = StoryObj<typeof VerifyUser>;

export const Primary: Story = {
	args: {},
};
