import {
  Component,
  type ErrorInfo,
  type ReactNode,
} from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
  onReset?: () => void
}

type ErrorBoundaryState = {
  hasError: boolean
}

class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log the error for debugging; production logging could use a service.
    console.error('Error Boundary caught an error:', error)
    console.error('Component stack:', info.componentStack)
  }

  handleReset = () => {
    // Ask the parent to fix the condition that caused the crash.
    this.props.onReset?.()

    // Reset the boundary so it can try rendering its children again.
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-lg border border-red-300 bg-red-50 p-5 text-red-800">
          <h2 className="text-lg font-semibold">
            Something went wrong.
          </h2>

          <p className="mt-2 text-sm">
            This section is temporarily unavailable.
            Please try again.
          </p>

          <button
            type="button"
            onClick={this.handleReset}
            className="mt-4 rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
          >
            Try Again
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary