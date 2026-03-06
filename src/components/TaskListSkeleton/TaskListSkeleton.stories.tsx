import type { Meta, StoryObj } from '@storybook/react-vite';
import { TaskListSkeleton } from './index';

/**
 * TaskListSkeleton component - Loading placeholder with pulse animation.
 * Shows 3 skeleton items (#F4F4F4 bg, #E4E4E4 bars).
 * Different widths: 60%, 70%, 80% for visual variety.
 */
const meta = {
  title: 'Components/TaskListSkeleton',
  component: TaskListSkeleton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof TaskListSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Loading state skeleton
 */
export const Default: Story = {};
