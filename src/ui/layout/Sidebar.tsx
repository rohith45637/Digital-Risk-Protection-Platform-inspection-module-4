import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
  const location = useLocation()
  const navItems = [
    { label: 'Dashboard', href: '/dashboard' },
    { label: 'Threats', href: '/threats' },
    { label: 'Monitoring', href: '/monitoring' },
    { label: 'Settings', href: '/settings' },
  ]

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard'
    }
    return location.pathname === href || location.pathname.startsWith(href)
  }

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <h1 className="text-xl font-bold text-white tracking-tight">Module 4</h1>
        <p className="text-xs text-slate-400 mt-1">Unified Risk Intelligence</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.label}
            to={item.href}
            className={`block px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive(item.href)
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="text-xs text-slate-500">
          <p>Digital Risk Protection</p>
          <p className="mt-1">Integration Layer</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
