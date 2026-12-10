import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { LogOut, ArrowRight, Compass } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export function Navbar() {
  const { currentUser, activeRole, logout, openAuthModal } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSignOut = async () => {
    const isOp = currentUser?.is_platform_operator || location.pathname.startsWith('/admin')
    await logout()
    if (isOp) {
      navigate('/admin')
    } else {
      navigate('/')
    }
  }

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-[#0F172A] text-white border-b border-slate-800 shadow-sm">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 px-3 sm:px-6 lg:px-8 xl:grid-cols-[auto_minmax(0,1fr)_auto] xl:gap-x-6">
        {/* Logo & Brand */}
        <Link to="/" className="group col-start-1 row-start-1 flex min-h-14 items-center gap-2 rounded-lg text-left focus-visible:outline-2 focus-visible:outline-blue-300 sm:gap-3">
          <div aria-hidden="true" className="size-8 shrink-0 rounded-lg bg-blue-600 flex items-center justify-center font-extrabold text-lg text-white shadow-sm transition-transform group-hover:scale-105">
            E
          </div>
          <span className="text-base font-extrabold tracking-tight text-white sm:text-lg">Eduflow</span>
        </Link>

        {/* Center Navigation Links */}
        <nav aria-label="Main navigation" className="col-span-full row-start-2 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-800 py-2 text-xs font-medium text-slate-300 sm:gap-x-5 sm:text-sm xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:justify-center xl:border-t-0">
          <Link
            to="/"
            aria-current={isActive('/') ? 'page' : undefined}
            className={`hover:text-white transition-colors ${isActive('/') ? 'text-blue-300 font-bold' : ''}`}
          >
            Overview
          </Link>
          <a href="/#features" className="hover:text-white transition-colors">
            Modules
          </a>
          <a href="/#curriculum" className="hover:text-white transition-colors">
            GES Curriculum
          </a>

          {currentUser && !currentUser.is_platform_operator && (
            <>
              <Link
                to="/school-register"
                aria-current={isActive('/school-register') ? 'page' : undefined}
                className={`hover:text-white transition-colors ${isActive('/school-register') ? 'text-blue-300 font-bold' : ''}`}
              >
                My Schools
              </Link>
              {currentUser.memberships?.school_id && (
                <Link
                  to="/workspace"
                  aria-current={isActive('/workspace') ? 'page' : undefined}
                  className={`hover:text-white transition-colors ${isActive('/workspace') ? 'text-blue-300 font-bold' : ''}`}
                >
                  Campus Workspace
                </Link>
              )}
            </>
          )}

          {currentUser?.is_platform_operator && (
            <Link
              to="/admin/dashboard"
              className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1"
            >
              <Compass className="size-4 shrink-0" />
              <span>Operator Console</span>
            </Link>
          )}
        </nav>

        {/* Right Action / Auth Controls */}
        <div className="col-start-2 row-start-1 flex min-w-0 justify-end xl:col-start-3">
          {currentUser ? (
            <div className="flex min-w-0 items-center gap-3">
              <div className="hidden min-w-0 max-w-44 text-right sm:block">
                <p className="truncate text-xs font-semibold text-slate-200" title={currentUser.email}>{currentUser.email}</p>
                <p className="text-[10px] text-blue-400">
                  {activeRole || (currentUser.is_platform_operator ? 'Platform Operator' : 'Proprietor')}
                </p>
              </div>
              <button
                onClick={handleSignOut}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap px-2.5 py-1.5 sm:px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-end gap-1 sm:gap-2">
              <button
                onClick={() => openAuthModal('login')}
                className="min-h-9 whitespace-nowrap px-2 py-1.5 sm:px-3.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white transition-colors"
              >
                Sign In
              </button>
              <button
                onClick={() => openAuthModal('signup')}
                className="flex min-h-9 items-center gap-1 whitespace-nowrap rounded-lg bg-blue-600 px-2.5 py-2 text-xs font-bold text-white hover:bg-blue-700 sm:px-4"
              >
                <span>Register School</span>
                <ArrowRight className="hidden size-3.5 shrink-0 sm:block" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

