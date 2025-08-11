import type { Meta, StoryObj } from '@storybook/react';

import NextInvoiceCard from './NextInvoiceCard';

const meta: Meta<typeof NextInvoiceCard> = {
	title: 'NextInvoiceCard',
	component: NextInvoiceCard,
};

export default meta;

type Story = StoryObj<typeof NextInvoiceCard>;

export const Primary: Story = {
	args: {},
};
