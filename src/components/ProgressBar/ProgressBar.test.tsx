import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ProgressBar } from './index';

// Mock do componente Confetti
jest.mock('../ConfettiAnimation', () => ({
  Confetti: ({ show }: { show: boolean }) => (
    <div data-testid="confetti-mock">{show ? 'Active' : 'Inactive'}</div>
  ),
}));

describe('ProgressBar Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('provides correct accessibility attributes', () => {
    render(<ProgressBar completed={5} total={10} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '50');
    expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
    expect(progressBar).toHaveAttribute('aria-valuetext', '5 of 10 tasks completed (50%)');
  });

  it('shows 0% when no tasks', () => {
    render(<ProgressBar completed={0} total={0} />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
  });

  it('triggers confetti when reaching 100%', () => {
    const { rerender } = render(<ProgressBar completed={9} total={10} />);
    expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Inactive');

    rerender(<ProgressBar completed={10} total={10} />);
    expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Active');
  });

  it('hides confetti after animation', async () => {
    const { rerender } = render(<ProgressBar completed={9} total={10} />);
    rerender(<ProgressBar completed={10} total={10} />);

    jest.advanceTimersByTime(5000);

    await waitFor(() => {
      expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Inactive');
    });
  });
});
