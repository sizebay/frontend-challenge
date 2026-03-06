import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Button } from './index';

describe('Button Component', () => {
  it('should render button with children', () => {
    render(<Button onClick={() => {}}>Click Me</Button>);

    expect(screen.getByRole('button', { name: 'Click Me' })).toBeInTheDocument();
  });

  it('should render with primary variant', () => {
    render(
      <Button onClick={() => {}} variant="primary">
        Primary
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-blue-600');
  });

  it('should render with secondary variant', () => {
    render(
      <Button onClick={() => {}} variant="secondary">
        Secondary
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toHaveClass('bg-gray-200');
  });

  it('should render disabled button', () => {
    render(
      <Button onClick={() => {}} disabled>
        Disabled
      </Button>
    );

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });
});
