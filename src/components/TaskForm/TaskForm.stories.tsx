import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { TaskForm } from './index';

/**
 * TaskForm component - Input with submit button to create new tasks.
 * Input: #F7F7F7 background, #DBDBDB border
 * Button: #4DA6B3 (teal), disabled when input empty
 * Responsive: 309px mobile, 680px desktop
 */
const meta = {
  title: 'Components/TaskForm',
  component: TaskForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onSubmit: fn(),
  },
} satisfies Meta<typeof TaskForm>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default empty form
 */
export const Default: Story = {};
