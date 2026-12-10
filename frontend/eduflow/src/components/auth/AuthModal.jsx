import React from 'react'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { LoginForm } from './LoginForm'
import { RegisterForm } from './RegisterForm'

export function AuthModal() {
  const { authModalOpen, closeAuthModal, authModalTab, setAuthModalTab } = useAuth()
  const navigate = useNavigate()

  if (!authModalOpen) return null

  const handleForgotPassword = () => {
    closeAuthModal()
    navigate('/forgot-password')
  }

  return (
    <div className="dialog-overlay bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl" role="dialog" aria-labelledby="auth-dialog-title">
        {/* Header / Tabs */}
        <div className="p-4 pb-0 sm:p-6 sm:pb-0">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <h2 id="auth-dialog-title" className="text-xl font-extrabold text-[#0F172A]">
                {authModalTab === 'login' ? 'Sign In to Eduflow' : 'Create Proprietor Account'}
              </h2>
            </div>
            <button
              type="button"
              onClick={closeAuthModal}
              aria-label="Close"
              className="shrink-0 rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setAuthModalTab('login')}
              className={`flex-1 py-2 rounded-md transition-all ${
                authModalTab === 'login'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthModalTab('signup')}
              className={`flex-1 py-2 rounded-md transition-all ${
                authModalTab === 'signup'
                  ? 'bg-white text-[#0F172A] shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              New Account
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 sm:pt-4">
          {authModalTab === 'login' ? (
            <LoginForm
              onSuccess={closeAuthModal}
              onForgotPassword={handleForgotPassword}
            />
          ) : (
            <RegisterForm onSuccess={closeAuthModal} />
          )}
        </div>
      </div>
    </div>
  )
}

