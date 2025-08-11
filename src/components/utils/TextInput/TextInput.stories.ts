import type { Meta, StoryObj } from '@storybook/react';

import TextInput from './TextInput';

const meta: Meta<typeof TextInput> = {
	title: 'TextInput',
	component: TextInput,
};

export default meta;

type Story = StoryObj<typeof TextInput>;

export const Primary: Story = {
	args: {
		name: 'text',
		placeholder: 'Text input',
		label: 'Text Input',
		type: 'text',
		disabled: false,
		variant: '',
	},
};

export const Curved: Story = {
	args: {
		name: 'text',
		placeholder: 'Text input',
		label: 'Text Input',
		type: 'text',
		disabled: false,
		variant: 'curved',
	},
};

export const Number: Story = {
	args: {
		name: 'number',
		placeholder: 'Number input',
		label: 'Number Input',
		type: 'number',
		disabled: false,
		variant: 'curved',
	},
};
