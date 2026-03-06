import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from './index';

/**
 * Header component displaying current date information.
 * Shows: day number (60px), month (uppercase), year, and weekday name.
 * Responsive: 309px mobile, 680px desktop.
 */
const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default header with current date
 */
export const Default: Story = {};
