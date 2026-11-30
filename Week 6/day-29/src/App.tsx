import { useState } from 'react'
import ErrorBoundary from './components/ErrorBoundary'
import CrashDemo from './components/CrashDemo'

function App() {
  // Control whether the demo component should deliberately crash.
  const [shouldCrash, setShouldCrash] = useState(false)

  return (
    <main className="min-h-screen space-y-6 p-8">
      <h1 className="text-2xl font-bold">
        Day 29 — Error Recovery
      </h1>

      {/* This button remains outside the boundary, so it stays usable. */}
      <button
        type="button"
        onClick={() => setShouldCrash(true)}
        disabled={shouldCrash}
        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        Trigger Demo Crash
      </button>

      {/* Protect the demo component from rendering errors. */}
      <ErrorBoundary
        onReset={() => setShouldCrash(false)}
      >
        <CrashDemo shouldCrash={shouldCrash} />
      </ErrorBoundary>
    </main>
  )
}

export default App