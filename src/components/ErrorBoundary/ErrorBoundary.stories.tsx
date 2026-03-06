import type { Meta, StoryObj } from '@storybook/react-vite';
import { ErrorBoundary } from './index';

/**
 * ErrorBoundary component - Catches React errors and displays fallback UI.
 * Default: red error message with reload button
 * Custom: accepts fallback prop for custom error UI
 */
const meta = {
  title: 'Components/ErrorBoundary',
  component: ErrorBoundary,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof ErrorBoundary>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Normal children (no error)
 */
export const NoError: Story = {
  args: {
    children: (
      <div className="p-8">
        <h1 className="text-2xl font-bold">Everything works fine!</h1>
        <p className="text-gray-600 mt-2">This component renders normally.</p>
      </div>
    ),
  },
};

/**
 * Default error fallback UI
 */
export const DefaultFallback: Story = {
  args: {
    children: null,
  },
  render: () => (
    <ErrorBoundary>
      <ThrowError />
    </ErrorBoundary>
  ),
};

/**
 * Custom fallback UI
 */
export const CustomFallback: Story = {
  args: {
    fallback: (
      <div className="p-8 bg-yellow-100 border border-yellow-400 rounded">
        <h2 className="text-xl font-bold text-yellow-800">Custom Error Message</h2>
        <p className="text-yellow-700 mt-2">This is a custom error fallback UI.</p>
      </div>
    ),
    children: <ThrowError />,
  },
};

// Helper component that throws an error
function ThrowError(): React.JSX.Element {
  throw new Error('Simulated error for Storybook');
}
