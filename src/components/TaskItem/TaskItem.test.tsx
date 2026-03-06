import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TaskItem } from './index';
import type { Task } from '../../types';

// Mock do createPortal para testar tooltip
jest.mock('react-dom', () => ({
  ...jest.requireActual('react-dom'),
  createPortal: (node: React.ReactNode) => node,
}));

describe('TaskItem Component', () => {
  const mockTask: Task = {
    id: '1',
    title: 'Test Task',
    completed: false,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  };

  const mockOnSelect = jest.fn();
  const mockOnToggle = jest.fn();
  const mockOnUpdate = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnSelect.mockClear();
    mockOnToggle.mockClear();
    mockOnUpdate.mockClear();
    mockOnDelete.mockClear();
  });

  it('should render task title', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('Test Task')).toBeInTheDocument();
  });

  it('should call onSelect when clicked', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    fireEvent.click(screen.getByRole('listitem'));
    expect(mockOnSelect).toHaveBeenCalledTimes(1);
  });

  it('should show line-through when task is completed', () => {
    const completedTask = { ...mockTask, completed: true };

    render(
      <TaskItem
        task={completedTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    expect(title).toHaveClass('line-through');
  });

  it('should enter edit mode on double click', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    expect(screen.getByLabelText('Edit task title')).toBeInTheDocument();
  });

  it('should update task title and exit edit mode on blur', async () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    const input = screen.getByLabelText('Edit task title') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Updated Task' } });
    fireEvent.blur(input);

    expect(mockOnUpdate).toHaveBeenCalledWith('1', 'Updated Task');
    await waitFor(() => {
      expect(screen.queryByLabelText('Edit task title')).not.toBeInTheDocument();
    });
  });

  it('should update task on Enter key', async () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    const input = screen.getByLabelText('Edit task title') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Enter Updated' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(mockOnUpdate).toHaveBeenCalledWith('1', 'Enter Updated');
  });

  it('should cancel edit on Escape key', async () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    const input = screen.getByLabelText('Edit task title') as HTMLInputElement;
    fireEvent.change(input, { target: { value: 'Should Cancel' } });
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });

    expect(mockOnUpdate).not.toHaveBeenCalled();
    await waitFor(() => {
      expect(screen.queryByLabelText('Edit task title')).not.toBeInTheDocument();
    });
  });

  it('should not update if new title is empty', async () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    const input = screen.getByLabelText('Edit task title') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.blur(input);

    expect(mockOnUpdate).not.toHaveBeenCalled();
  });

  it('should show action buttons when selected', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={true}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByLabelText('Delete task: Test Task')).toBeInTheDocument();
    expect(screen.getByLabelText('Mark task as complete: Test Task')).toBeInTheDocument();
  });

  it('should not show action buttons when not selected', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.queryByLabelText('Delete task: Test Task')).not.toBeInTheDocument();
    expect(screen.queryByLabelText('Mark task as complete: Test Task')).not.toBeInTheDocument();
  });

  it('should call onDelete when delete button is clicked', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={true}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const deleteButton = screen.getByLabelText('Delete task: Test Task');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith('1');
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
  });

  it('should call onToggle when complete button is clicked', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={true}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const toggleButton = screen.getByLabelText('Mark task as complete: Test Task');
    fireEvent.click(toggleButton);

    expect(mockOnToggle).toHaveBeenCalledWith('1');
    expect(mockOnToggle).toHaveBeenCalledTimes(1);
  });

  it('should show different button label for completed task', () => {
    const completedTask = { ...mockTask, completed: true };

    render(
      <TaskItem
        task={completedTask}
        isSelected={true}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByLabelText('Mark task as incomplete: Test Task')).toBeInTheDocument();
  });

  it('should show tooltip when selected and not editing', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={true}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByText('Edit task')).toBeInTheDocument();
  });

  it('should not show tooltip when not selected', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.queryByText('Edit task')).not.toBeInTheDocument();
  });

  it('should show action buttons in edit mode', () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    expect(screen.getByLabelText('Delete task: Test Task')).toBeInTheDocument();
    expect(screen.getByLabelText('Mark task as complete: Test Task')).toBeInTheDocument();
  });

  it('should have correct background color when selected', () => {
    const { container } = render(
      <TaskItem
        task={mockTask}
        isSelected={true}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const item = container.firstChild;
    expect(item).toHaveClass('bg-[#FFFFFF]');
  });

  it('should have correct background color when not selected', () => {
    const { container } = render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const item = container.firstChild;
    expect(item).toHaveClass('bg-[#F4F4F4]');
  });

  it('should trim whitespace from updated title', async () => {
    render(
      <TaskItem
        task={mockTask}
        isSelected={false}
        onSelect={mockOnSelect}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const title = screen.getByText('Test Task');
    fireEvent.doubleClick(title);

    const input = screen.getByLabelText('Edit task title') as HTMLInputElement;
    fireEvent.change(input, { target: { value: '  Trimmed Title  ' } });
    fireEvent.blur(input);

    expect(mockOnUpdate).toHaveBeenCalledWith('1', 'Trimmed Title');
  });
});
