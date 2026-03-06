import { render, screen, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';
import * as storageUtils from './utils/storage';

// Mock das funções de storage
jest.mock('./utils/storage', () => ({
  loadTasks: jest.fn(),
  saveTasks: jest.fn(),
  generateId: jest.fn(),
}));

describe('App Component', () => {
  const mockLoadTasks = storageUtils.loadTasks as jest.Mock;
  const mockGenerateId = storageUtils.generateId as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    mockLoadTasks.mockReturnValue([]);
    mockGenerateId.mockReturnValue('mock-id');
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render the app with all main components', async () => {
    render(<App />);

    // Avança timer para passar do loading
    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(screen.getByRole('form', { name: 'Add new task' })).toBeInTheDocument();
      expect(screen.getByRole('progressbar')).toBeInTheDocument();
      expect(screen.getByRole('toolbar', { name: 'Task filtering and search' })).toBeInTheDocument();
    });
  });

  it('should show loading skeleton initially', () => {
    render(<App />);

    expect(screen.getByText('Loading tasks...')).toBeInTheDocument();
  });

  it('should hide loading skeleton after data loads', async () => {
    render(<App />);

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(screen.queryByText('Loading tasks...')).not.toBeInTheDocument();
    });
  });

  it('should load tasks from storage on mount', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Test Task',
        completed: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
    mockLoadTasks.mockReturnValue(mockTasks);

    render(<App />);

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      expect(mockLoadTasks).toHaveBeenCalledTimes(1);
    });
  });

  it('should show progress bar with correct values', async () => {
    const mockTasks = [
      {
        id: '1',
        title: 'Task 1',
        completed: true,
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

    render(<App />);

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      const progressBar = screen.getByRole('progressbar');
      expect(progressBar).toHaveAttribute('aria-valuetext', '1 of 2 tasks completed (50%)');
    });
  });

  it('should render ErrorBoundary wrapper', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it('should integrate with TaskProvider', async () => {
    render(<App />);

    act(() => {
      jest.advanceTimersByTime(300);
    });

    await waitFor(() => {
      // Verifica se contexto está funcionando através dos componentes renderizados
      expect(screen.getByRole('form')).toBeInTheDocument();
      expect(screen.getByRole('toolbar')).toBeInTheDocument();
    });
  });
});
