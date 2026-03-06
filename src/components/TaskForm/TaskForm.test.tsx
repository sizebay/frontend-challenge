import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TaskForm } from './index';

describe('TaskForm Component', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  it('should render form with input and submit button', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    expect(screen.getByRole('form', { name: 'Add new task' })).toBeInTheDocument();
    expect(screen.getByLabelText('New task title')).toBeInTheDocument();
    expect(screen.getByLabelText('Add task')).toBeInTheDocument();
  });

  it('should render input with placeholder text', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByPlaceholderText('Add new item…');
    expect(input).toBeInTheDocument();
  });

  it('should update input value when typing', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'New Task' } });

    expect(input.value).toBe('New Task');
  });

  it('should submit form with trimmed title and clear input', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title') as HTMLInputElement;
    const form = screen.getByRole('form');

    fireEvent.change(input, { target: { value: '  Test Task  ' } });
    fireEvent.submit(form);

    expect(mockOnSubmit).toHaveBeenCalledWith('Test Task');
    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    expect(input.value).toBe('');
  });

  it('should not submit form with empty title', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const form = screen.getByRole('form');
    fireEvent.submit(form);

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('should not submit form with only whitespace', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title');
    const form = screen.getByRole('form');

    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(form);

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('should disable submit button when input is empty', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const button = screen.getByLabelText('Add task');
    expect(button).toBeDisabled();
  });

  it('should enable submit button when input has text', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title');
    const button = screen.getByLabelText('Add task');

    fireEvent.change(input, { target: { value: 'New Task' } });

    expect(button).not.toBeDisabled();
  });

  it('should disable submit button when input has only whitespace', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title');
    const button = screen.getByLabelText('Add task');

    fireEvent.change(input, { target: { value: '   ' } });

    expect(button).toBeDisabled();
  });

  it('should have correct ARIA attributes', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title');
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('should submit on button click', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title');
    const button = screen.getByLabelText('Add task');

    fireEvent.change(input, { target: { value: 'Click Test' } });
    fireEvent.click(button);

    expect(mockOnSubmit).toHaveBeenCalledWith('Click Test');
  });

  it('should handle multiple submissions', () => {
    render(<TaskForm onSubmit={mockOnSubmit} />);

    const input = screen.getByLabelText('New task title') as HTMLInputElement;
    const form = screen.getByRole('form');

    // First submission
    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.submit(form);
    expect(input.value).toBe('');

    // Second submission
    fireEvent.change(input, { target: { value: 'Task 2' } });
    fireEvent.submit(form);

    expect(mockOnSubmit).toHaveBeenCalledTimes(2);
    expect(mockOnSubmit).toHaveBeenNthCalledWith(1, 'Task 1');
    expect(mockOnSubmit).toHaveBeenNthCalledWith(2, 'Task 2');
    expect(input.value).toBe('');
  });
});
