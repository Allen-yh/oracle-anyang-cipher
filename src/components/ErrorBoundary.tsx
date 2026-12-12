import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Oracle runtime boundary caught:', error, info);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="min-h-screen w-full bg-[#0B0B0D] text-[#EDE6D6] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-12 h-12 rounded-xl border border-[#C8A25A]/50 bg-[#C8A25A]/10 flex items-center justify-center text-xl text-[#FFD97D] mb-4">
          殷
        </div>
        <h1 className="text-base font-semibold tracking-wide text-[#FFD97D] mb-2">
          ORACLE · 殷契
        </h1>
        <p className="text-xs text-[#C7BBA7] max-w-xs leading-relaxed mb-4">
          展柜渲染遇到异常，请点击下方按钮重新开启。
          <br />
          Exhibition display encountered an error. Please reload.
        </p>
        {this.state.message && (
          <pre className="text-[11px] text-[#8F8778] bg-black/50 border border-white/10 rounded-lg p-3 max-w-xs overflow-auto mb-4 text-left">
            {this.state.message}
          </pre>
        )}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="px-5 py-2.5 rounded-full bg-[#C8A25A]/25 border border-[#FFD97D]/50 text-xs font-medium text-[#FFD97D]"
        >
          重新加载 / Reload
        </button>
      </div>
    );
  }
}
