import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMsg: string;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, errorMsg: '' };

  static getDerivedStateFromError(err: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      errorMsg: err instanceof Error ? err.message : String(err ?? ''),
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            style={{
              background: '#FFFFFF',
              border: '1px solid #CDE0E8',
              borderRadius: 20,
              padding: 28,
              maxWidth: 420,
              textAlign: 'center',
            }}
          >
            <h2 style={{ marginTop: 0 }}>Lunde hit a small snag</h2>
            <p style={{ color: '#435E6E' }}>
              Your progress is saved. Tap below to return to your topics.
            </p>
            <button
              onClick={() => window.location.reload()}
              style={{
                padding: '12px 22px',
                borderRadius: 12,
                background: '#1D5B79',
                color: '#FFFFFF',
                fontWeight: 800,
              }}
            >
              Reload Lunde
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>
);
