
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ParkingCircle, Menu, X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useEffect } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  useEffect(() => {
    const sectionId = window.location.hash.slice(1)

    if (!sectionId) return

    const timer = setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 100)

    return () => clearTimeout(timer)
  }, [navigate])

  function closeMenu() {
    setMenuOpen(false)
  }

  function navigateToSection(sectionId) {
    setMenuOpen(false)

    if (window.location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      return
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function handleLogout() {
    logout()
    closeMenu()
    navigate('/')
  }

  return (
    <header className="border-b border-slate-100 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
            <ParkingCircle size={25} />
          </div>

          <span className="text-xl font-bold tracking-tight">
            Smart<span className="text-emerald-600">Park</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <Link
            to="/parking"
            className="transition hover:text-emerald-600"
          >
            Find parking
          </Link>

          <button
            type="button"
            onClick={() => navigateToSection('how-it-works')}
            className="transition hover:text-emerald-600"
          >
            How it works
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('features')}
            className="transition hover:text-emerald-600"
          >
            Why SmartPark
          </button>
        </div>

        {/* Desktop authentication actions */}
        <div className="hidden items-center gap-3 sm:flex">
          {isAuthenticated ? (
            <>
              <Link
                to="/my-bookings"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-green-200 "
              >
                My bookings
              </Link>
              <span className="text-sm font-medium text-slate-700">
                Hi, {user?.name || 'User'}
              </span>
              {user?.role === 'OWNER' && (
                <button
                  onClick={() => navigate('/owner/dashboard')}
                  className="font-medium text-slate-700 transition hover:text-blue-600"
                >
                  Owner Dashboard
                </button>
              )}

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-slate-50"
              >
                Log in
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Register
              </Link>

            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          className="rounded-lg p-2 hover:bg-slate-100 sm:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="space-y-1 border-t border-slate-100 px-5 py-4 sm:hidden">

          <Link
            to="/parking"
            onClick={closeMenu}
            className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-slate-50"
          >
            Find parking
          </Link>

          <button
            type="button"
            onClick={() => navigateToSection('how-it-works')}
            className="block w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-slate-50"
          >
            How it works
          </button>

          <button
            type="button"
            onClick={() => navigateToSection('features')}
            className="block w-full rounded-lg px-3 py-3 text-left text-sm font-medium hover:bg-slate-50"
          >
            Why SmartPark
          </button>

          {/* Mobile authentication actions */}
          <div className="flex gap-3 pt-3">
            {isAuthenticated ? (
              <>
                <Link
                  to="/my-bookings"
                  onClick={closeMenu}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold"
                >
                  My bookings
                </Link>
                <span className="flex flex-1 items-center px-3 text-sm font-medium text-slate-700">
                  Hi, {user?.name || 'User'}
                </span>
                {user?.role === 'OWNER' && (
                  <button
                    onClick={() => navigate('/owner/dashboard')}
                    className="font-medium text-slate-700 transition hover:text-blue-600"
                  >
                    Owner Dashboard
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold"
                >
                  Log in
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="flex-1 rounded-xl bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
