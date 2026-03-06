import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Header } from './index';

describe('Header Component', () => {
  beforeEach(() => {
    // Mock da data fixa para testes consistentes
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2026-03-06T10:00:00')); // 06 de março de 2026, sexta-feira
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should render the current day with leading zero', () => {
    render(<Header />);
    
    const dayElement = screen.getByText('06');
    expect(dayElement).toBeInTheDocument();
    expect(dayElement).toHaveClass('text-[60px]');
  });

  it('should render the current month in uppercase', () => {
    render(<Header />);
    
    const monthElement = screen.getByText('MAR');
    expect(monthElement).toBeInTheDocument();
    expect(monthElement).toHaveClass('text-[24px]');
  });

  it('should render the current year', () => {
    render(<Header />);
    
    const yearElement = screen.getByText('2026');
    expect(yearElement).toBeInTheDocument();
  });

  it('should render the day name', () => {
    render(<Header />);
    
    const dayNameElement = screen.getByText('Friday');
    expect(dayNameElement).toBeInTheDocument();
  });

  it('should render with correct responsive width classes', () => {
    const { container } = render(<Header />);
    
    const headerDiv = container.firstChild;
    expect(headerDiv).toHaveClass('w-[309px]', 'h-[79px]', 'md:w-[680px]');
  });

  it('should format day with leading zero for single digit days', () => {
    jest.setSystemTime(new Date('2026-03-03T10:00:00')); // dia 3
    
    render(<Header />);
    
    expect(screen.getByText('03')).toBeInTheDocument();
  });

  it('should not add leading zero for double digit days', () => {
    jest.setSystemTime(new Date('2026-03-15T10:00:00')); // dia 15
    
    render(<Header />);
    
    expect(screen.getByText('15')).toBeInTheDocument();
  });

  it('should render all date parts together', () => {
    render(<Header />);
    
    // Verifica se todos os elementos estão presentes
    expect(screen.getByText('06')).toBeInTheDocument();
    expect(screen.getByText('MAR')).toBeInTheDocument();
    expect(screen.getByText('2026')).toBeInTheDocument();
    expect(screen.getByText('Friday')).toBeInTheDocument();
  });
});
