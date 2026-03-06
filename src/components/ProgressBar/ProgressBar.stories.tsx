import type { Meta, StoryObj } from '@storybook/react-vite';
import { ProgressBar } from './index';

/**
 * ProgressBar component showing task completion percentage.
 * Green (#5DE290) fill animates smoothly. Triggers confetti at 100%.
 * Responsive: 309px mobile, 680px desktop.
 */
const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    completed: {
      control: { type: 'number', min: 0, max: 10 },
    },
    total: {
      control: { type: 'number', min: 0, max: 10 },
    },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Empty progress - 0%
 */
export const Empty: Story = {
  args: {
    completed: 0,
    total: 10,
  },
};

/**
 * Half complete - 50%
 */
export const HalfComplete: Story = {
  args: {
    completed: 5,
    total: 10,
  },
};

/**
 * Almost done - 80%
 */
export const AlmostDone: Story = {
  args: {
    completed: 8,
    total: 10,
  },
};

/**
 * Complete - 100% (triggers confetti)
 */
export const Complete: Story = {
  args: {
    completed: 10,
    total: 10,
  },
};

/**
 * No tasks
 */
export const NoTasks: Story = {
  args: {
    completed: 0,
    total: 0,
  },
};
