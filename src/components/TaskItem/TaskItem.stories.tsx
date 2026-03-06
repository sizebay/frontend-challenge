import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { TaskItem } from './index';
import type { Task } from '../../types';

/**
 * TaskItem component - Individual task with interactive states.
 * Single-click: select (shows delete/complete buttons)
 * Double-click: edit mode
 * Selected: white background with "Edit task" tooltip
 * Unselected: #F4F4F4 background
 * Completed: line-through text
 */
const meta = {
  title: 'Components/TaskItem',
  component: TaskItem,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    isSelected: {
      control: 'boolean',
    },
  },
  args: {
    onSelect: fn(),
    onToggle: fn(),
    onUpdate: fn(),
    onDelete: fn(),
  },
} satisfies Meta<typeof TaskItem>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleTask: Task = {
  id: '1',
  title: 'Buy groceries',
  completed: false,
  createdAt: new Date(),
  updatedAt: new Date(),
};

const completedTask: Task = {
  id: '2',
  title: 'Finish project documentation',
  completed: true,
  createdAt: new Date(),
  updatedAt: new Date(),
};

/**
 * Default unselected task
 */
export const Default: Story = {
  args: {
    task: sampleTask,
    isSelected: false,
  },
};

/**
 * Selected task (shows action buttons)
 */
export const Selected: Story = {
  args: {
    task: sampleTask,
    isSelected: true,
  },
};

/**
 * Completed task (line-through)
 */
export const Completed: Story = {
  args: {
    task: completedTask,
    isSelected: false,
  },
};

/**
 * Completed and selected
 */
export const CompletedSelected: Story = {
  args: {
    task: completedTask,
    isSelected: true,
  },
};

/**
 * Long task title
 */
export const LongTitle: Story = {
  args: {
    task: {
      ...sampleTask,
      title: 'This is a very long task title that should be displayed properly without breaking the layout',
    },
    isSelected: false,
  },
};
