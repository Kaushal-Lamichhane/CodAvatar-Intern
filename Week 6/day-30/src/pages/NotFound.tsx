import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="mx-auto max-w-3xl p-8 text-center">
      <p className="text-sm font-semibold text-blue-700">
        ERROR 404
      </p>

      <h1 className="mt-2 text-3xl font-bold">
        Page not found
      </h1>

      <p className="mt-3 text-slate-600">
        The page you're looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-blue-700 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
      >
        Go to dashboard
      </Link>
    </main>
  )
}

export default NotFound 