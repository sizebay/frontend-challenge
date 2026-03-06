import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Modal } from './index';

describe('Modal Component', () => {
  it('should render children content', () => {
    render(
      <Modal>
        <h1>Test Content</h1>
        <p>This is a test</p>
      </Modal>
    );

    expect(screen.getByText('Test Content')).toBeInTheDocument();
    expect(screen.getByText('This is a test')).toBeInTheDocument();
  });

  it('should render with correct responsive width classes', () => {
    const { container } = render(
      <Modal>
        <div>Content</div>
      </Modal>
    );

    const modalDiv = container.firstChild;
    expect(modalDiv).toHaveClass('w-[341px]', 'h-[780px]', 'md:w-[800px]', 'md:h-[650px]');
  });

  it('should render with correct styling classes', () => {
    const { container } = render(
      <Modal>
        <div>Content</div>
      </Modal>
    );

    const modalDiv = container.firstChild;
    expect(modalDiv).toHaveClass('bg-white', 'rounded-[4px]');
  });

  it('should render with correct padding classes', () => {
    const { container } = render(
      <Modal>
        <div>Content</div>
      </Modal>
    );

    const modalDiv = container.firstChild;
    expect(modalDiv).toHaveClass('px-4', 'py-6', 'md:px-10', 'md:py-8');
  });

  it('should render multiple children elements', () => {
    render(
      <Modal>
        <button>Button 1</button>
        <button>Button 2</button>
        <input placeholder="Test input" />
      </Modal>
    );

    expect(screen.getByText('Button 1')).toBeInTheDocument();
    expect(screen.getByText('Button 2')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Test input')).toBeInTheDocument();
  });

  it('should render empty modal when no children provided', () => {
    const { container } = render(<Modal>{null}</Modal>);
    
    const modalDiv = container.firstChild;
    expect(modalDiv).toBeInTheDocument();
    expect(modalDiv).toHaveClass('bg-white');
  });
});
