import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { ProgressBar } from './index';

// Mock do componente Confetti
jest.mock('../ConfettiAnimation', () => ({
  Confetti: ({ show }: { show: boolean }) => (
    <div data-testid="confetti-mock">{show ? 'Confetti Active' : 'Confetti Inactive'}</div>
  ),
}));

describe('ProgressBar Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render progressbar with correct ARIA attributes', () => {
    render(<ProgressBar completed={5} total={10} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-label', 'Task completion progress');
    expect(progressBar).toHaveAttribute('aria-valuenow', '50');
    expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
    expect(progressBar).toHaveAttribute('aria-valuetext', '5 of 10 tasks completed (50%)');
  });

  it('should calculate percentage correctly', () => {
    const { container } = render(<ProgressBar completed={3} total={10} />);

    const progressFill = container.querySelector('.bg-\\[\\#5DE290\\]');
    expect(progressFill).toHaveStyle({ width: '30%' });
  });

  it('should show 0% when total is 0', () => {
    const { container } = render(<ProgressBar completed={0} total={0} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '0');
    
    const progressFill = container.querySelector('.bg-\\[\\#5DE290\\]');
    expect(progressFill).toHaveStyle({ width: '0%' });
  });

  it('should show 100% when all tasks completed', () => {
    const { container } = render(<ProgressBar completed={10} total={10} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '100');
    
    const progressFill = container.querySelector('.bg-\\[\\#5DE290\\]');
    expect(progressFill).toHaveStyle({ width: '100%' });
  });

  it('should show confetti when reaching 100%', () => {
    const { rerender } = render(<ProgressBar completed={9} total={10} />);

    // Verifica que confetti está inativo
    expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Confetti Inactive');

    // Atualiza para 100%
    rerender(<ProgressBar completed={10} total={10} />);

    // Verifica que confetti foi ativado
    expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Confetti Active');
  });

  it('should hide confetti after animation duration', async () => {
    const { rerender } = render(<ProgressBar completed={9} total={10} />);

    // Atualiza para 100%
    rerender(<ProgressBar completed={10} total={10} />);

    expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Confetti Active');

    // Avança o timer e espera estado atualizar
    jest.advanceTimersByTime(5000);

    await waitFor(() => {
      expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Confetti Inactive');
    });
  });

  it('should show confetti if already at 100% on first render', () => {
    render(<ProgressBar completed={10} total={10} />);

    // Quando começa em 100%, prevPercentage é 0, então confetti aparece
    expect(screen.getByTestId('confetti-mock')).toHaveTextContent('Confetti Active');
  });

  it('should render with correct responsive width classes', () => {
    const { container } = render(<ProgressBar completed={5} total={10} />);

    const containerDiv = container.firstChild;
    expect(containerDiv).toHaveClass('w-[309px]', 'md:w-[680px]');
  });

  it('should round percentage for ARIA attributes', () => {
    render(<ProgressBar completed={1} total={3} />);

    const progressBar = screen.getByRole('progressbar');
    // 1/3 = 33.333... -> arredonda para 33
    expect(progressBar).toHaveAttribute('aria-valuenow', '33');
  });

  it('should handle decimal percentages correctly', () => {
    const { container } = render(<ProgressBar completed={1} total={3} />);

    const progressFill = container.querySelector('.bg-\\[\\#5DE290\\]');
    // 1/3 = 33.333...%
    expect(progressFill).toHaveStyle({ width: '33.33333333333333%' });
  });
});
