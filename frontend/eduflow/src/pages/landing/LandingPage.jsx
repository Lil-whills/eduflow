import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Building2, GraduationCap, Users } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

export function LandingPage() {
  const { openAuthModal } = useAuth()
  const navigate = useNavigate()

  return (
    <div className="flex-1">
      <section className="border-b border-blue-950 bg-linear-to-br from-navy via-navy to-blue-950 px-4 py-14 text-white sm:px-6 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-balance text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
            School management for <span className="text-blue-300">Ghanaian basic schools</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-sm leading-relaxed text-slate-300 sm:text-lg">
            Manage student enrollment, staff, and academic setup for Kindergarten, Primary, and Junior High.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700"
            >
              Register Your School
              <ArrowRight className="size-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="min-h-11 rounded-xl border border-slate-600 bg-slate-800 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Sign In to Campus
            </button>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto w-full max-w-7xl scroll-mt-40 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 className="mb-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">Platform modules</h2>
        <div className="grid gap-4 md:grid-cols-3 lg:gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Users className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-navy">Student records</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Register students, manage guardian contacts, and review enrollment by class.
            </p>
          </div>

          <div id="curriculum" className="scroll-mt-40 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <GraduationCap className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-navy">Academic setup</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Set academic terms, organize GES class levels and streams, and map subjects to classes.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Building2 className="size-5" />
            </div>
            <h3 className="text-lg font-bold text-navy">Campus staff</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Invite staff, manage their workspace roles, and assign teachers to classes and subjects.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-100 px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center lg:px-2">
          <h2 className="text-lg font-bold text-navy">Get started with Eduflow</h2>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <button
              type="button"
              onClick={() => openAuthModal('signup')}
              className="min-h-11 flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white hover:bg-blue-700"
            >
              Sign Up Now
            </button>
            <button
              type="button"
              onClick={() => navigate('/accept-invite')}
              className="min-h-11 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-slate-700 hover:bg-slate-50"
            >
              Accept Invitation
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
