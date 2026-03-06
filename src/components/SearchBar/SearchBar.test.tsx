import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { SearchBar } from './index';

describe('SearchBar Component', () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  it('should render search input', () => {
    render(<SearchBar value="" onChange={mockOnChange} />);

    expect(screen.getByPlaceholderText('search items')).toBeInTheDocument();
  });

  it('should display value', () => {
    render(<SearchBar value="test search" onChange={mockOnChange} />);

    const input = screen.getByPlaceholderText('search items') as HTMLInputElement;
    expect(input.value).toBe('test search');
  });

  it('should have search icon', () => {
    const { container } = render(<SearchBar value="" onChange={mockOnChange} />);

    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });
});
