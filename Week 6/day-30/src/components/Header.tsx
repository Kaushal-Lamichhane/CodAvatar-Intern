import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link
          to="/"
          className="text-xl font-bold text-blue-700"
        >
          TaskFlow
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-4 text-sm font-medium"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? 'text-blue-700 underline underline-offset-4'
                : 'text-slate-600 hover:text-blue-700'
            }
          >
            Dashboard
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header