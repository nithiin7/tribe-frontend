import type { Meta, StoryObj } from '@storybook/react';

import SelectInput from './SelectInput';

const meta: Meta<typeof SelectInput> = {
	title: 'SelectInput',
	component: SelectInput,
};

export default meta;

type Story = StoryObj<typeof SelectInput>;

export const Primary: Story = {
	args: {
		placeholder: 'Select options',
		label: 'Select',
		showErrors: false,
		isMulti: false,
		value: null,
		isDisabled: false,
		errors: [],
		options: [
			{ label: 'Option1', value: 'option1' },
			{ label: 'Option2', value: 'option2' },
			{ label: 'Option3', value: 'option3' },
		],
	},
};
