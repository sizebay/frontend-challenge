import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { TaskList } from './index';
import type { Task } from '../../types';

/**
 * TaskList component - Scrollable list of tasks with empty states.
 * Max height: 272px mobile, 208px desktop
 * Empty states: no results, no completed, default empty
 * Supports: selection, toggle, update, delete
 */
const meta = {
  title: 'Components/TaskList',
  component: TaskList,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onToggle: fn(),
    onUpdate: fn(),
    onDelete: fn(),
    onClearFilter: fn(),
    onClearSearch: fn(),
  },
} satisfies Meta<typeof TaskList>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleTasks: Task[] = [
  { id: '1', title: 'Buy groceries', completed: false, createdAt: new Date(), updatedAt: new Date() },
  { id: '2', title: 'Finish project', completed: true, createdAt: new Date(), updatedAt: new Date() },
  { id: '3', title: 'Call dentist', completed: false, createdAt: new Date(), updatedAt: new Date() },
];

const manyTasks: Task[] = Array.from({ length: 10 }, (_, i) => ({
  id: `${i + 1}`,
  title: `Task ${i + 1}`,
  completed: i % 2 === 0,
  createdAt: new Date(),
  updatedAt: new Date(),
}));

/**
 * List with multiple tasks
 */
export const WithTasks: Story = {
  args: {
    tasks: sampleTasks,
  },
};

/**
 * Empty list
 */
export const Empty: Story = {
  args: {
    tasks: [],
  },
};

/**
 * No search results
 */
export const NoSearchResults: Story = {
  args: {
    tasks: [],
    searchValue: 'nonexistent',
    onClearSearch: fn(),
  },
};

/**
 * No completed tasks
 */
export const NoCompletedTasks: Story = {
  args: {
    tasks: [],
    currentFilter: 'completed',
    onClearFilter: fn(),
  },
};

/**
 * Scrollable list (many tasks)
 */
export const ScrollableList: Story = {
  args: {
    tasks: manyTasks,
  },
};

/**
 * Single task
 */
export const SingleTask: Story = {
  args: {
    tasks: [sampleTasks[0]],
  },
};
