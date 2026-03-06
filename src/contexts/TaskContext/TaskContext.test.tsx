import { renderHook, act, waitFor } from '@testing-library/react';
import { TaskProvider } from './index';
import { useTaskContext } from '../../hooks/useTaskContext';
import * as storageUtils from '../../utils/storage';

// Mock das funções de storage
jest.mock('../../utils/storage', () => ({
  loadTasks: jest.fn(),
  saveTasks: jest.fn(),
  generateId: jest.fn(),
}));

describe('TaskContext', () => {
  const mockLoadTasks = storageUtils.loadTasks as jest.Mock;
  const mockSaveTasks = storageUtils.saveTasks as jest.Mock;
  const mockGenerateId = storageUtils.generateId as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    mockLoadTasks.mockReturnValue([]);
    mockGenerateId.mockReturnValue('mock-id-123');
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <TaskProvider>{children}</TaskProvider>
  );

  it('should provide initial context values', async () => {
    const { result } = renderHook(() => useTaskContext(), { wrapper });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.tasks).toEqual([]);
    expect(result.current.filter).toBe('all');
    expect(result.current.searchValue).toBe('');
    expect(result.current.filteredTasks).toEqual([]);

    // Avança timer para simular loading
    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('should load tasks from storage on mount', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Task 1',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.tasks).toEqual(mockTasks);
      expect(mockLoadTasks).toHaveBeenCalledTimes(1);
    });
  });

  it('should add a new task', async () => {
    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.addTask('New Task');
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0]).toMatchObject({
      id: 'mock-id-123',
      title: 'New Task',
      completed: false,
    });
    expect(mockGenerateId).toHaveBeenCalledTimes(1);
  });

  it('should trim whitespace when adding task', async () => {
    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.addTask('  Trimmed Task  ');
    });

    expect(result.current.tasks[0].title).toBe('Trimmed Task');
  });

  it('should update task', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Original Title',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.updateTask('1', { title: 'Updated Title' });
    });

    expect(result.current.tasks[0].title).toBe('Updated Title');
    expect(result.current.tasks[0].updatedAt).toBeInstanceOf(Date);
  });

  it('should not update non-existent task', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Task 1',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.updateTask('non-existent', { title: 'Should Not Update' });
    });

    expect(result.current.tasks[0].title).toBe('Task 1');
  });

  it('should delete task', async () => {
    const mockTasks = [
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
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.deleteTask('1');
    });

    expect(result.current.tasks).toHaveLength(1);
    expect(result.current.tasks[0].id).toBe('2');
  });

  it('should toggle task completion', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Task 1',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.toggleTask('1');
    });

    expect(result.current.tasks[0].completed).toBe(true);

    act(() => {
      result.current.toggleTask('1');
    });

    expect(result.current.tasks[0].completed).toBe(false);
  });

  it('should filter active tasks', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Active Task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        title: 'Completed Task',
        completed: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setFilter('active');
    });

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].id).toBe('1');
  });

  it('should filter completed tasks', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Active Task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        title: 'Completed Task',
        completed: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setFilter('completed');
    });

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].id).toBe('2');
  });

  it('should search tasks by title', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Buy groceries',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        title: 'Clean house',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setSearchValue('groceries');
    });

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].title).toBe('Buy groceries');
  });

  it('should search case-insensitively', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Buy GROCERIES',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setSearchValue('groceries');
    });

    expect(result.current.filteredTasks).toHaveLength(1);
  });

  it('should combine filter and search', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Buy groceries',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        title: 'Buy milk',
        completed: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '3',
        title: 'Clean house',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.setFilter('active');
      result.current.setSearchValue('buy');
    });

    expect(result.current.filteredTasks).toHaveLength(1);
    expect(result.current.filteredTasks[0].id).toBe('1');
  });

  it('should save tasks to storage after changes', async () => {
    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    // Clear any previous calls from initialization
    mockSaveTasks.mockClear();

    act(() => {
      result.current.addTask('New Task');
    });

    await waitFor(() => {
      expect(mockSaveTasks).toHaveBeenCalled();
    });
  });

  it('should add new tasks at the beginning of the list', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Old Task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.addTask('New Task');
    });

    expect(result.current.tasks[0].title).toBe('New Task');
    expect(result.current.tasks[1].title).toBe('Old Task');
  });

  it('should update updatedAt when toggling task', async () => {
    const oldDate = new Date('2024-01-01');
    const mockTasks = [
      {
        id: '1',
        title: 'Task 1',
        completed: false,
        createdAt: oldDate,
        updatedAt: oldDate,
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    const { result } = renderHook(() => useTaskContext(), { wrapper });

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    act(() => {
      result.current.toggleTask('1');
    });

    expect(result.current.tasks[0].updatedAt.getTime()).toBeGreaterThan(oldDate.getTime());
  });
});
