import { Component } from 'react'

/**
 * React Error Boundary to prevent heavy widgets (e.g. 3D WebGL viewer) from
 * crashing the entire application if WebGL or asset loading fails.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, errorMessage: '' }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unable to render this module.',
    }
  }

  componentDidCatch() {
    // Error captured by boundary fallback UI.
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return typeof this.props.fallback === 'function'
          ? this.props.fallback(this.state.errorMessage)
          : this.props.fallback
      }
      return (
        <div className="rounded-lg border border-border bg-surface-muted p-6 text-center">
          <p className="text-sm font-semibold text-text">
            Display temporarily unavailable
          </p>
          <p className="mt-1 text-xs text-muted">{this.state.errorMessage}</p>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
