import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Input } from './index';

describe('Input Component', () => {
  it('should render input with label', () => {
    render(
      <Input
        label="Task Title"
        value=""
        onChange={() => {}}
        placeholder="Enter task"
      />
    );

    expect(screen.getByLabelText('Task Title')).toBeInTheDocument();
  });

  it('should render input with value', () => {
    render(
      <Input
        label="Task Title"
        value="Test Value"
        onChange={() => {}}
        placeholder="Enter task"
      />
    );

    const input = screen.getByLabelText('Task Title') as HTMLInputElement;
    expect(input.value).toBe('Test Value');
  });

  it('should render with placeholder', () => {
    render(
      <Input
        label="Task Title"
        value=""
        onChange={() => {}}
        placeholder="Enter your task here"
      />
    );

    expect(screen.getByPlaceholderText('Enter your task here')).toBeInTheDocument();
  });

  it('should have unique id for accessibility', () => {
    const { container } = render(
      <Input
        label="Task Title"
        value=""
        onChange={() => {}}
        placeholder="Enter task"
      />
    );

    const input = container.querySelector('input');
    const label = container.querySelector('label');

    expect(input).toHaveAttribute('id');
    expect(label).toHaveAttribute('for', input?.getAttribute('id'));
  });
});
