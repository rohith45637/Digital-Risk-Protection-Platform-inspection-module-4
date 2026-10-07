import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { IconBell, IconMenu, IconShield } from '../icons'
import { getRouteMeta } from './routeMeta'
import { useThreatData } from './ThreatProvider'

const Header = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const location = useLocation()
  const meta = getRouteMeta(location.pathname)
  const { threats, sourceHealth } = useThreatData()

  const onlineCount = sourceHealth.filter(s => s.available).length
  const totalSources = sourceHealth.length
  const allOnline = totalSources > 0 && onlineCount === totalSources
  const anyOnline = onlineCount > 0

  const attentionCount = threats.filter(
    t => (t.risk_level === 'critical' || t.risk_level === 'high') && t.status === 'active',
  ).length

  return (
    <header className="sticky top-0 z-30 bg-abyss-950/80 backdrop-blur-xl border-b border-abyss-700/50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onMenuClick}
              className="lg:hidden p-2 -ml-2 rounded-lg text-mist-400 hover:text-mist-100 hover:bg-abyss-800 transition-colors focus-ring"
              aria-label="Open navigation menu"
            >
              <IconMenu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-mist-100 tracking-tight truncate">
                {meta.title}
              </h1>
              <p className="text-[13px] text-mist-400 truncate mt-0.5 hidden sm:block">
                {meta.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${
                allOnline
                  ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                  : anyOnline
                    ? 'bg-amber-500/10 border-amber-500/25 text-amber-300'
                    : 'bg-red-500/10 border-red-500/25 text-red-300'
              }`}
              role="status"
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  allOnline ? 'bg-emerald-400' : anyOnline ? 'bg-amber-400' : 'bg-red-400'
                } animate-soft-pulse`}
              />
              {allOnline ? 'All systems online' : anyOnline ? 'Partial availability' : 'System offline'}
            </div>

            <Link
              to="/threats"
              className="relative p-2.5 rounded-xl text-mist-400 hover:text-mist-100 hover:bg-abyss-800/80 border border-abyss-700/50 transition-all duration-200 focus-ring"
              aria-label={`Notifications: ${attentionCount} threats need attention`}
            >
              <IconBell className="w-[18px] h-[18px]" />
              {attentionCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-gradient-to-r from-red-500 to-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow-lg shadow-red-500/30">
                  {attentionCount > 99 ? '99+' : attentionCount}
                </span>
              )}
            </Link>

            <div className="flex items-center gap-2.5 pl-1">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pulse-500/25 to-royal-500/25 border border-pulse-500/30 flex items-center justify-center">
                <IconShield className="w-4.5 h-4.5 text-pulse-300" />
              </div>
              <div className="hidden lg:block">
                <p className="text-[13px] font-semibold text-mist-100 leading-tight">Security Analyst</p>
                <p className="text-[11px] text-mist-500 leading-tight mt-0.5">Protection Team</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
