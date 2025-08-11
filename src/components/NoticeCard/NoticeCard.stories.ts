import type { Meta, StoryObj } from '@storybook/react';

import NoticeCard from './NoticeCard';

const meta: Meta<typeof NoticeCard> = {
	title: 'NoticeCard',
	component: NoticeCard,
};

export default meta;

type Story = StoryObj<typeof NoticeCard>;

export const Primary: Story = {
	args: {},
};
