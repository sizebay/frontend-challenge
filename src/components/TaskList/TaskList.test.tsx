import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { TaskList } from './index';
import type { Task } from '../../types';

// Mock do TaskItem para simplificar os testes
jest.mock('../TaskItem', () => ({
  TaskItem: ({ task, isSelected, onSelect, onToggle, onUpdate, onDelete }: {
    task: Task;
    isSelected: boolean;
    onSelect: () => void;
    onToggle: (id: string) => void;
    onUpdate: (id: string, title: string) => void;
    onDelete: (id: string) => void;
  }) => (
    <div data-testid={`task-item-${task.id}`}>
      <span>{task.title}</span>
      <button onClick={onSelect} data-testid={`select-${task.id}`}>
        {isSelected ? 'Selected' : 'Select'}
      </button>
      <button onClick={() => onToggle(task.id)} data-testid={`toggle-${task.id}`}>
        Toggle
      </button>
      <button onClick={() => onUpdate(task.id, 'Updated')} data-testid={`update-${task.id}`}>
        Update
      </button>
      <button onClick={() => onDelete(task.id)} data-testid={`delete-${task.id}`}>
        Delete
      </button>
    </div>
  ),
}));

describe('TaskList Component', () => {
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Task 1',
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      title: 'Task 2',
      completed: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const mockOnToggle = jest.fn();
  const mockOnUpdate = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnClearFilter = jest.fn();
  const mockOnClearSearch = jest.fn();

  beforeEach(() => {
    mockOnToggle.mockClear();
    mockOnUpdate.mockClear();
    mockOnDelete.mockClear();
    mockOnClearFilter.mockClear();
    mockOnClearSearch.mockClear();
  });

  it('should render list of tasks', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByTestId('task-item-1')).toBeInTheDocument();
    expect(screen.getByTestId('task-item-2')).toBeInTheDocument();
  });

  it('should render correct ARIA label with task count', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByRole('list')).toHaveAttribute('aria-label', 'Task list (2 items)');
  });

  it('should render singular item in ARIA label', () => {
    const singleTask = [mockTasks[0]];

    render(
      <TaskList
        tasks={singleTask}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(screen.getByRole('list')).toHaveAttribute('aria-label', 'Task list (1 item)');
  });

  it('should render empty div when no tasks', () => {
    const { container } = render(
      <TaskList
        tasks={[]}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    expect(container.querySelector('.h-\\[19px\\]')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('should show "no results" message when search has no matches', () => {
    render(
      <TaskList
        tasks={[]}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        searchValue="nonexistent"
        onClearSearch={mockOnClearSearch}
      />
    );

    expect(screen.getByText(/Your search found no results/i)).toBeInTheDocument();
    expect(screen.getByText('Clean the search here')).toBeInTheDocument();
  });

  it('should call onClearSearch when clear search button clicked', () => {
    render(
      <TaskList
        tasks={[]}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        searchValue="test"
        onClearSearch={mockOnClearSearch}
      />
    );

    const clearButton = screen.getByText('Clean the search here');
    fireEvent.click(clearButton);

    expect(mockOnClearSearch).toHaveBeenCalledTimes(1);
  });

  it('should show "no done items" message when completed filter has no results', () => {
    render(
      <TaskList
        tasks={[]}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        currentFilter="completed"
        onClearFilter={mockOnClearFilter}
      />
    );

    expect(screen.getByText(/There are no items marked as done/i)).toBeInTheDocument();
    expect(screen.getByText('Clear the filter here')).toBeInTheDocument();
  });

  it('should call onClearFilter when clear filter button clicked', () => {
    render(
      <TaskList
        tasks={[]}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        currentFilter="completed"
        onClearFilter={mockOnClearFilter}
      />
    );

    const clearButton = screen.getByText('Clear the filter here');
    fireEvent.click(clearButton);

    expect(mockOnClearFilter).toHaveBeenCalledTimes(1);
  });

  it('should select task when clicked', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const selectButton = screen.getByTestId('select-1');
    expect(selectButton).toHaveTextContent('Select');

    fireEvent.click(selectButton);
    expect(selectButton).toHaveTextContent('Selected');
  });

  it('should deselect task when clicked again', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const selectButton = screen.getByTestId('select-1');

    // Select
    fireEvent.click(selectButton);
    expect(selectButton).toHaveTextContent('Selected');

    // Deselect
    fireEvent.click(selectButton);
    expect(selectButton).toHaveTextContent('Select');
  });

  it('should call onToggle and deselect task', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    // Select first
    const selectButton = screen.getByTestId('select-1');
    fireEvent.click(selectButton);
    expect(selectButton).toHaveTextContent('Selected');

    // Toggle
    const toggleButton = screen.getByTestId('toggle-1');
    fireEvent.click(toggleButton);

    expect(mockOnToggle).toHaveBeenCalledWith('1');
    expect(selectButton).toHaveTextContent('Select');
  });

  it('should call onUpdate', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const updateButton = screen.getByTestId('update-1');
    fireEvent.click(updateButton);

    expect(mockOnUpdate).toHaveBeenCalledWith('1', 'Updated');
  });

  it('should call onDelete and deselect task', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    // Select first
    const selectButton = screen.getByTestId('select-1');
    fireEvent.click(selectButton);
    expect(selectButton).toHaveTextContent('Selected');

    // Delete
    const deleteButton = screen.getByTestId('delete-1');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  it('should only allow one task to be selected at a time', () => {
    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
      />
    );

    const select1 = screen.getByTestId('select-1');
    const select2 = screen.getByTestId('select-2');

    // Select task 1
    fireEvent.click(select1);
    expect(select1).toHaveTextContent('Selected');
    expect(select2).toHaveTextContent('Select');

    // Select task 2
    fireEvent.click(select2);
    expect(select1).toHaveTextContent('Select');
    expect(select2).toHaveTextContent('Selected');
  });

  it('should register deselect callback when onDeselectAll provided', () => {
    const mockOnDeselectAll = jest.fn();

    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        onDeselectAll={mockOnDeselectAll}
      />
    );

    expect(mockOnDeselectAll).toHaveBeenCalledWith(expect.any(Function));
  });

  it('should deselect task when deselect callback is called', () => {
    let deselectCallback: (() => void) | undefined;
    const mockOnDeselectAll = jest.fn((callback: () => void) => {
      deselectCallback = callback;
    });

    render(
      <TaskList
        tasks={mockTasks}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        onDeselectAll={mockOnDeselectAll}
      />
    );

    const selectButton = screen.getByTestId('select-1');

    // Select task
    fireEvent.click(selectButton);
    expect(selectButton).toHaveTextContent('Selected');

    // Call deselect callback
    if (deselectCallback) {
      deselectCallback();
    }

    expect(selectButton).toHaveTextContent('Select');
  });

  it('should not show clear buttons when callbacks not provided', () => {
    render(
      <TaskList
        tasks={[]}
        onToggle={mockOnToggle}
        onUpdate={mockOnUpdate}
        onDelete={mockOnDelete}
        searchValue="test"
      />
    );

    expect(screen.queryByText('Clean the search here')).not.toBeInTheDocument();
  });
});
