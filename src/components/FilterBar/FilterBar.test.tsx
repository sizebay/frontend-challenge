import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FilterBar } from './index';

describe('FilterBar Component', () => {
  const mockOnFilterChange = jest.fn();
  const mockOnSearchChange = jest.fn();

  beforeEach(() => {
    mockOnFilterChange.mockClear();
    mockOnSearchChange.mockClear();
  });

  it('should render search input and filter buttons', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByLabelText('Search tasks')).toBeInTheDocument();
    expect(screen.getByText('Done')).toBeInTheDocument();
    expect(screen.getByText('Pending')).toBeInTheDocument();
  });

  it('should display search placeholder', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    expect(screen.getByPlaceholderText('search items')).toBeInTheDocument();
  });

  it('should call onSearchChange when typing in search input', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const searchInput = screen.getByLabelText('Search tasks');
    fireEvent.change(searchInput, { target: { value: 'test search' } });

    expect(mockOnSearchChange).toHaveBeenCalledWith('test search');
    expect(mockOnSearchChange).toHaveBeenCalledTimes(1);
  });

  it('should display search value in input', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue="my search"
        onSearchChange={mockOnSearchChange}
      />
    );

    const searchInput = screen.getByLabelText('Search tasks') as HTMLInputElement;
    expect(searchInput.value).toBe('my search');
  });

  it('should call onFilterChange when Done button is clicked', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const doneButton = screen.getByLabelText('Show completed tasks only');
    fireEvent.click(doneButton);

    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
    expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
  });

  it('should call onFilterChange when Pending button is clicked', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const pendingButton = screen.getByLabelText('Show pending tasks only');
    fireEvent.click(pendingButton);

    expect(mockOnFilterChange).toHaveBeenCalledWith('active');
    expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
  });

  it('should highlight Done button when filter is completed', () => {
    render(
      <FilterBar
        currentFilter="completed"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const doneButton = screen.getByLabelText('Show completed tasks only');
    expect(doneButton).toHaveAttribute('aria-pressed', 'true');
    expect(doneButton).toHaveClass('text-[#4DA6B3]', 'border-[#4DA6B3]');
  });

  it('should highlight Pending button when filter is active', () => {
    render(
      <FilterBar
        currentFilter="active"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const pendingButton = screen.getByLabelText('Show pending tasks only');
    expect(pendingButton).toHaveAttribute('aria-pressed', 'true');
    expect(pendingButton).toHaveClass('text-[#4DA6B3]', 'border-[#4DA6B3]');
  });

  it('should not highlight any button when filter is all', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const doneButton = screen.getByLabelText('Show completed tasks only');
    const pendingButton = screen.getByLabelText('Show pending tasks only');

    expect(doneButton).toHaveAttribute('aria-pressed', 'false');
    expect(pendingButton).toHaveAttribute('aria-pressed', 'false');
  });

  it('should show checkmark icon only on active Done button', () => {
    render(
      <FilterBar
        currentFilter="completed"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const doneButton = screen.getByLabelText('Show completed tasks only');
    const svg = doneButton.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should not show checkmark icon on inactive buttons', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const doneButton = screen.getByLabelText('Show completed tasks only');
    const pendingButton = screen.getByLabelText('Show pending tasks only');

    expect(doneButton.querySelector('svg')).not.toBeInTheDocument();
    expect(pendingButton.querySelector('svg')).not.toBeInTheDocument();
  });

  it('should have correct ARIA roles', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    expect(screen.getByRole('toolbar', { name: 'Task filtering and search' })).toBeInTheDocument();
    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'Filter tasks by status' })).toBeInTheDocument();
  });

  it('should handle multiple search changes', () => {
    render(
      <FilterBar
        currentFilter="all"
        onFilterChange={mockOnFilterChange}
        searchValue=""
        onSearchChange={mockOnSearchChange}
      />
    );

    const searchInput = screen.getByLabelText('Search tasks');

    fireEvent.change(searchInput, { target: { value: 'first' } });
    fireEvent.change(searchInput, { target: { value: 'second' } });
    fireEvent.change(searchInput, { target: { value: 'third' } });

    expect(mockOnSearchChange).toHaveBeenCalledTimes(3);
    expect(mockOnSearchChange).toHaveBeenNthCalledWith(1, 'first');
    expect(mockOnSearchChange).toHaveBeenNthCalledWith(2, 'second');
    expect(mockOnSearchChange).toHaveBeenNthCalledWith(3, 'third');
  });
});
