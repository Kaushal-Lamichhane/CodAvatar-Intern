type CrashDemoProps = {
  shouldCrash: boolean
}

function CrashDemo({ shouldCrash }: CrashDemoProps) {
  // Only throw when the parent enables the crash.
  if (shouldCrash) {
    throw new Error('Intentional crash for Day 29 testing')
  }

  return (
    <p className="rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
      The demo component recovered successfully!
    </p>
  )
}

export default CrashDemo