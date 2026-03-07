import type { Meta, StoryObj } from '@storybook/react-vite';
import { Confetti } from './index';

const meta = {
  title: 'Components/ConfettiAnimation',
  component: Confetti,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    show: {
      control: 'boolean',
      description: 'Controls confetti visibility and animation trigger',
    },
  },
} satisfies Meta<typeof Confetti>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Confetti animation visible - celebration effect with 50 pieces
 */
export const Visible: Story = {
  args: {
    show: true,
  },
  play: async () => {
    // Animation auto-plays when show=true
    // Auto-hides after 3 seconds
  },
};

/**
 * Confetti hidden - default state
 */
export const Hidden: Story = {
  args: {
    show: false,
  },
};
