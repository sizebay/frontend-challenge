import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { FilterBar } from './index';

/**
 * FilterBar component - Combines filter buttons (Done/Pending) and search input.
 * Buttons: 64px/83px width, #4DA6B3 active state with checkmark
 * Search: 450px desktop, 309px mobile, #4DA6B3 focus
 * Layout: vertical on mobile, horizontal on desktop
 */
const meta = {
  title: 'Components/FilterBar',
  component: FilterBar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    currentFilter: {
      control: 'select',
      options: ['all', 'active', 'completed'],
    },
    searchValue: {
      control: 'text',
    },
  },
  args: {
    onFilterChange: fn(),
    onSearchChange: fn(),
  },
} satisfies Meta<typeof FilterBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * All tasks (default filter)
 */
export const AllTasks: Story = {
  args: {
    currentFilter: 'all',
    searchValue: '',
  },
};

/**
 * Active filter selected
 */
export const ActiveFilter: Story = {
  args: {
    currentFilter: 'active',
    searchValue: '',
  },
};

/**
 * Completed filter selected
 */
export const CompletedFilter: Story = {
  args: {
    currentFilter: 'completed',
    searchValue: '',
  },
};

/**
 * With search value
 */
export const WithSearch: Story = {
  args: {
    currentFilter: 'all',
    searchValue: 'Buy groceries',
  },
};

/**
 * Active filter with search
 */
export const ActiveWithSearch: Story = {
  args: {
    currentFilter: 'active',
    searchValue: 'meeting',
  },
};
