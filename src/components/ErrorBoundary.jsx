import React from 'react';
import { useLocation } from 'react-router-dom';

class ErrorBoundaryInner extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[ErrorBoundary caught error]:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  componentDidUpdate(prevProps) {
    if (this.props.location?.pathname !== prevProps.location?.pathname && this.state.hasError) {
      this.setState({ hasError: false, error: null, errorInfo: null });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '60vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          <div style={{
            background: '#FEF2F2',
            border: '1px solid #FECACA',
            borderRadius: '16px',
            padding: '32px 28px',
            maxWidth: '520px',
            width: '100%',
            boxShadow: '0 4px 16px rgba(0,0,0,0.06)'
          }}>
            <h3 style={{ color: '#991B1B', margin: '0 0 12px 0', fontSize: '18px', fontWeight: '700' }}>
              Trang web đang tải lại nội dung
            </h3>
            <p style={{ color: '#6B7280', fontSize: '14px', marginBottom: '20px', lineHeight: 1.5 }}>
              Hệ thống đã tự động ghi nhận và bảo vệ phiên làm việc của bạn. Bạn có thể nhấn thử lại ngay lập tức.
            </p>
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button
                onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
                style={{
                  background: '#2563EB',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Thử lại ngay
              </button>
              <button
                onClick={() => window.location.reload()}
                style={{
                  background: '#fff',
                  color: '#374151',
                  border: '1px solid #D1D5DB',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Tải lại trang
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const ErrorBoundary = ({ children }) => {
  let location = null;
  try {
    location = useLocation();
  } catch {
    // If used outside router context
    location = null;
  }
  return <ErrorBoundaryInner location={location}>{children}</ErrorBoundaryInner>;
};

export default ErrorBoundary;
