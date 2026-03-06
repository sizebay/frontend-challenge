import type { Meta, StoryObj } from '@storybook/react-vite';
import { Confetti } from './index';

/**
 * Confetti component - Celebration animation triggered at 100% completion.
 * 50 pieces with random colors, sizes, positions, and fall speeds.
 * Shapes: squares, circles, rectangles
 * Auto-hides after 3 seconds
 */
const meta = {
  title: 'Components/ConfettiAnimation',
  component: Confetti,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    show: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Confetti>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Confetti visible
 */
export const Visible: Story = {
  args: {
    show: true,
  },
};

/**
 * Confetti hidden
 */
export const Hidden: Story = {
  args: {
    show: false,
  },
};
