import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary component - Catches JavaScript errors in child components
 * Displays fallback UI instead of crashing the entire app
 * 
 * @example
 * <ErrorBoundary fallback={<div>Something went wrong</div>}>
 *   <MyComponent />
 * </ErrorBoundary>
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    if (process.env.NODE_ENV === 'development') {
      console.error('ErrorBoundary caught an error:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#555555] flex items-center justify-center p-4">
          <div className="w-[341px] md:w-[800px] bg-white rounded-[4px] shadow-[0px_3px_6px_rgba(0,0,0,0.16)] px-4 py-6 md:px-10 md:py-8">
            <div className="text-center">
              <h1 className="text-[24px] font-medium text-[#E34F4F] mb-4">
                Oops! Something went wrong
              </h1>
              <p className="text-[14px] text-[#848484] mb-6">
                The application encountered an unexpected error. Please refresh the page to try again.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-[#4DA6B3] text-white text-[14px] rounded-[4px] hover:opacity-80 transition-opacity"
              >
                Refresh Page
              </button>
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-6 text-left">
                  <summary className="text-[14px] text-[#848484] cursor-pointer mb-2">
                    Error Details (Development Only)
                  </summary>
                  <pre className="text-[12px] text-[#E34F4F] bg-[#F7F7F7] p-4 rounded-[4px] overflow-auto max-h-[200px]">
                    {this.state.error.message}
                    {'\n\n'}
                    {this.state.error.stack}
                  </pre>
                </details>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
