import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  IconDashboard,
  IconBrand,
  IconAssets,
  IconSocial,
  IconSocialThreats,
  IconAccounts,
  IconApps,
  IconAppThreats,
  IconThreats,
  IconRisk,
  IconReports,
  IconMonitoring,
  IconSettings,
  IconShield,
  IconCircleDot,
  IconGlobe,
  IconScan,
} from '../icons'
import { useThreatData } from './ThreatProvider'

interface NavItem {
  label: string
  href: string
  icon: (props: { className?: string }) => React.ReactNode
}

interface NavSection {
  label: string
  items: NavItem[]
}

const navSections: NavSection[] = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: IconDashboard },
    ],
  },
  {
    label: 'Protection',
    items: [
      { label: 'Brand Intelligence', href: '/brand', icon: IconBrand },
      { label: 'Brand Assets', href: '/brand/assets', icon: IconAssets },
      { label: 'Website Scanner', href: '/website-scanner', icon: IconGlobe },
      { label: 'App Scanner', href: '/app-scanner', icon: IconScan },
      { label: 'Social Monitoring', href: '/social', icon: IconSocial },
      { label: 'Social Threats', href: '/social/threats', icon: IconSocialThreats },
      { label: 'Social Accounts', href: '/social/accounts', icon: IconAccounts },
      { label: 'App Protection', href: '/apps', icon: IconApps },
      { label: 'App Threats', href: '/apps/threats', icon: IconAppThreats },
    ],
  },
  {
    label: 'Intelligence',
    items: [
      { label: 'Threat Intelligence', href: '/threats', icon: IconThreats },
      { label: 'Risk Analysis', href: '/risk', icon: IconRisk },
      { label: 'Reports', href: '/reports', icon: IconReports },
    ],
  },
  {
    label: 'Management',
    items: [
      { label: 'Monitoring', href: '/monitoring', icon: IconMonitoring },
      { label: 'Settings', href: '/settings', icon: IconSettings },
    ],
  },
]

const Sidebar = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const location = useLocation()
  const { sourceHealth } = useThreatData()
  const allOnline = sourceHealth.length > 0 && sourceHealth.every(s => s.available)
  const anyOnline = sourceHealth.some(s => s.available)

  const isActive = (href: string) => {
    if (href === '/dashboard') return location.pathname === '/dashboard' || location.pathname === '/'
    return location.pathname === href || location.pathname.startsWith(href + '/')
  }

  return (
    <>
      <div
        className={`fixed inset-0 bg-abyss-950/70 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 left-0 h-full w-[268px] bg-abyss-900/95 backdrop-blur-xl border-r border-abyss-700/60 z-50 flex flex-col transition-transform duration-300 ease-out lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary navigation"
      >
        <div className="px-5 pt-6 pb-5 border-b border-abyss-700/60">
          <Link to="/dashboard" onClick={onClose} className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pulse-500 to-royal-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconShield className="w-5.5 h-5.5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-mist-100 leading-tight tracking-tight">
                Digital Risk Protection
              </p>
              <p className="text-[11px] text-pulse-400/90 font-medium mt-0.5 tracking-wide">
                AI-Powered Protection Platform
              </p>
            </div>
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
          {navSections.map((section) => (
            <div key={section.label}>
              <p className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-mist-500">
                {section.label}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => {
                  const active = isActive(item.href)
                  const Icon = item.icon
                  return (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        onClick={onClose}
                        className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13.5px] font-medium transition-all duration-200 focus-ring ${
                          active
                            ? 'bg-gradient-to-r from-pulse-500/15 to-royal-500/10 text-mist-100'
                            : 'text-mist-400 hover:text-mist-100 hover:bg-abyss-800/70'
                        }`}
                      >
                        {active && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-gradient-to-b from-pulse-400 to-royal-500" />
                        )}
                        <Icon
                          className={`w-[18px] h-[18px] shrink-0 transition-colors duration-200 ${
                            active ? 'text-pulse-400' : 'text-mist-500 group-hover:text-mist-300'
                          }`}
                        />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-abyss-700/60">
          <div className="rounded-xl bg-abyss-850/80 border border-abyss-700/50 px-3.5 py-3">
            <div className="flex items-center gap-2.5">
              <span className={`relative flex h-2 w-2`}>
                <span
                  className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-soft-pulse ${
                    allOnline ? 'bg-emerald-400' : anyOnline ? 'bg-amber-400' : 'bg-red-400'
                  }`}
                />
                <span
                  className={`relative inline-flex rounded-full h-2 w-2 ${
                    allOnline ? 'bg-emerald-400' : anyOnline ? 'bg-amber-400' : 'bg-red-400'
                  }`}
                />
              </span>
              <span className="text-xs font-medium text-mist-200">
                {allOnline ? 'All systems operational' : anyOnline ? 'Partial availability' : 'System offline'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-[11px] text-mist-500">
              <IconCircleDot className="w-3 h-3" />
              <span>Protection active · 3 sources</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
