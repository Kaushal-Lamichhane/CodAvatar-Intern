import {
  Component,
  type ErrorInfo,
  type ReactNode,
} from 'react'

type ErrorBoundaryProps = {
  children: ReactNode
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
    // Log diagnostic information for development and monitoring.
    console.error('Application rendering error:', error)
    console.error('Component stack:', info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto max-w-2xl p-8">
          <section
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-900"
          >
            <h1 className="text-xl font-bold">
              Something went wrong.
            </h1>

            <p className="mt-2 text-sm">
              This part of the application could not be displayed.
              Please reload the page and try again.
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
            >
              Reload application
            </button>
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary