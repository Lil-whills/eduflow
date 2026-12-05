import React from 'react'
import { Link } from 'react-router-dom'
import { Shield } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-400 border-t border-slate-800 py-6 px-4 text-xs">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-center sm:text-left">
        <p>© 2026 Eduflow Ghana</p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link
            to="/admin"
            className="text-slate-300 hover:text-amber-400 transition-colors flex items-center gap-1"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>Operator Portal</span>
          </Link>
          <span>•</span>
          <a
            href="/api/v1/docs/swagger/"
            target="_blank"
            rel="noreferrer"
            className="text-slate-300 hover:text-white transition-colors"
          >
            OpenAPI Docs
          </a>
        </div>
      </div>
    </footer>
  )
}

