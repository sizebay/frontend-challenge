import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal } from './index';

/**
 * Modal container component - white rounded card with shadow.
 * Responsive: 341x780px mobile, 800x650px desktop.
 * Provides consistent padding and styling for the todo app.
 */
const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'gray',
      values: [
        { name: 'gray', value: '#555555' },
      ],
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Modal with sample content
 */
export const Default: Story = {
  args: {
    children: (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">Modal Content</h1>
        <p className="text-gray-600">
          This is the modal container that wraps the entire todo application.
          It provides the white card background with rounded corners and shadow.
        </p>
      </div>
    ),
  },
};

/**
 * Empty modal
 */
export const Empty: Story = {
  args: {
    children: <div className="text-gray-400">Empty modal</div>,
  },
};
