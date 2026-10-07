import React from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { useThreatData } from '../ui/layout/ThreatProvider'
import { UnifiedThreat, ThreatStatus, ThreatRiskLevel } from '../models/unified-threat'
import {
  IconBrand,
  IconSocial,
  IconApps,
  IconRefresh,
  IconAlert,
  IconTrendUp,
  IconCircleDot,
  IconTarget,
  IconClock,
  IconCheckCircle,
} from '../ui/icons'

interface SourceCard {
  key: string
  label: string
  description: string
  icon: (props: { className?: string }) => React.ReactNode
  match: (name: string) => boolean
}

const sourceCards: SourceCard[] = [
  {
    key: 'brand',
    label: 'Brand Protection',
    description: 'Verified brand identity and official asset registry',
    icon: IconBrand,
    match: (name) => name.toLowerCase().includes('brand'),
  },
  {
    key: 'social',
    label: 'Social Monitoring',
    description: 'Impersonation detection across social platforms',
    icon: IconSocial,
    match: (name) => name.toLowerCase().includes('social'),
  },
  {
    key: 'app',
    label: 'App Protection',
    description: 'Suspicious app detection in app stores',
    icon: IconApps,
    match: (name) => name.toLowerCase().includes('app'),
  },
]

const statusStyles: Record<ThreatStatus, string> = {
  active: 'bg-red-500/10 text-red-300 border-red-500/25',
  under_review: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  resolved: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  dismissed: 'bg-abyss-700/60 text-mist-400 border-abyss-600/50',
}

const riskStyles: Record<ThreatRiskLevel, string> = {
  critical: 'text-red-300',
  high: 'text-orange-300',
  medium: 'text-amber-300',
  low: 'text-emerald-300',
}

const Monitoring = () => {
  const { threats, loading, error, refresh, sourceHealth, lastSync } = useThreatData()

  const totalThreats = threats.length
  const socialThreats = threats.filter(t => t.source_type === 'social')
  const appStoreThreats = threats.filter(t => t.source_type === 'app_store')

  const statusCounts = {
    active: threats.filter(t => t.status === 'active').length,
    under_review: threats.filter(t => t.status === 'under_review').length,
    resolved: threats.filter(t => t.status === 'resolved').length,
    dismissed: threats.filter(t => t.status === 'dismissed').length,
  }

  const riskCounts = {
    critical: threats.filter(t => t.risk_level === 'critical').length,
    high: threats.filter(t => t.risk_level === 'high').length,
    medium: threats.filter(t => t.risk_level === 'medium').length,
    low: threats.filter(t => t.risk_level === 'low').length,
  }

  const lastUpdated = threats.length > 0
    ? new Date(Math.max(...threats.map(t => new Date(t.updated_at).getTime()))).toLocaleString()
    : 'No data yet'

  const monitoringItems = [
    {
      label: 'Social Media Monitoring',
      threats: socialThreats,
      description: 'Twitter, Instagram, Facebook, LinkedIn and other platforms',
      icon: IconSocial,
      iconClass: 'text-pulse-300',
    },
    {
      label: 'App Store Monitoring',
      threats: appStoreThreats,
      description: 'Google Play and Apple App Store',
      icon: IconApps,
      iconClass: 'text-royal-300',
    },
  ]

  if (loading) {
    return (
      <MainLayout>
        <div className="card-surface p-6 animate-rise">
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-24 rounded-xl" />
            ))}
          </div>
        </div>
      </MainLayout>
    )
  }

  if (error) {
    return (
      <MainLayout>
        <div className="card-surface p-10 text-center animate-rise" role="alert">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-5">
            <IconAlert className="w-7 h-7 text-red-300" />
          </div>
          <h3 className="text-base font-semibold text-mist-100">Monitoring unavailable</h3>
          <p className="text-sm text-mist-400 mt-2 max-w-md mx-auto leading-relaxed">
            {error}. Check that your protection sources are running, then try again.
          </p>
          <button
            onClick={refresh}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pulse-500/15 hover:bg-pulse-500/25 text-sm font-semibold text-pulse-300 border border-pulse-500/30 transition-all focus-ring"
          >
            <IconRefresh className="w-4 h-4" />
            Retry
          </button>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface p-6 sm:p-7 animate-rise">
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-500 to-royal-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconCheckCircle className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                System <span className="text-gradient">Monitoring</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Real-time health of your protection sources and ongoing detection activity.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              {lastSync && (
                <div className="hidden sm:flex items-center gap-2 text-xs text-mist-500">
                  <IconClock className="w-4 h-4" />
                  Last updated {lastSync.toLocaleTimeString()}
                </div>
              )}
              <button
                onClick={refresh}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-abyss-800 hover:bg-abyss-700/70 text-sm font-medium text-mist-200 border border-abyss-700/70 transition-all focus-ring"
              >
                <IconRefresh className="w-4 h-4" />
                Refresh
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {sourceCards.map((card, index) => {
            const health = sourceHealth.find(s => card.match(s.name))
            const available = health ? health.available : false
            const Icon = card.icon
            return (
              <div
                key={card.key}
                className="card-surface card-surface-hover p-5 animate-rise"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-11 h-11 rounded-xl bg-abyss-800/80 border border-abyss-700/60 flex items-center justify-center`}>
                    <Icon className="w-5.5 h-5.5 text-pulse-300" />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                      available
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                        : 'bg-red-500/10 text-red-300 border-red-500/25'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${available ? 'bg-emerald-400' : 'bg-red-400'}`} />
                    {available ? 'Online' : 'Offline'}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-mist-100 mt-4">{card.label}</h3>
                <p className="text-xs text-mist-500 mt-1 leading-relaxed">{card.description}</p>
              </div>
            )
          })}
        </div>

        <div className="card-surface p-5 sm:p-6 animate-rise">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-mist-100">Detection Activity</h3>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-soft-pulse" />
              <span className="text-xs text-emerald-300 font-medium">Active</span>
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl p-4">
              <p className="text-[11px] text-mist-500 uppercase tracking-wider">Total Threats</p>
              <p className="text-2xl font-bold text-mist-100 mt-1.5 tabular-nums">{totalThreats}</p>
            </div>
            <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl p-4">
              <p className="text-[11px] text-mist-500 uppercase tracking-wider">Active</p>
              <p className="text-2xl font-bold text-red-300 mt-1.5 tabular-nums">{statusCounts.active}</p>
            </div>
            <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl p-4">
              <p className="text-[11px] text-mist-500 uppercase tracking-wider">Investigating</p>
              <p className="text-2xl font-bold text-amber-300 mt-1.5 tabular-nums">{statusCounts.under_review}</p>
            </div>
            <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl p-4">
              <p className="text-[11px] text-mist-500 uppercase tracking-wider">Resolved</p>
              <p className="text-2xl font-bold text-emerald-300 mt-1.5 tabular-nums">{statusCounts.resolved}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {monitoringItems.map((item, idx) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-abyss-800/80 border border-abyss-700/60 flex items-center justify-center">
                      <Icon className={`w-4.5 h-4.5 ${item.iconClass}`} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-mist-100">{item.label}</h3>
                      <p className="text-[11px] text-mist-500 mt-0.5">{item.description}</p>
                    </div>
                  </div>
                  <span className="text-xs text-mist-400 bg-abyss-800/80 px-2.5 py-1 rounded-full border border-abyss-700/60 tabular-nums">
                    {item.threats.length} threat{item.threats.length === 1 ? '' : 's'}
                  </span>
                </div>
                <div className="space-y-2.5">
                  {item.threats.length === 0 ? (
                    <div className="flex items-center gap-3 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/20 px-4 py-3.5">
                      <IconCheckCircle className="w-4.5 h-4.5 text-emerald-300 shrink-0" />
                      <p className="text-xs text-mist-300 leading-relaxed">
                        No threats detected in this source. Monitoring continues automatically.
                      </p>
                    </div>
                  ) : (
                    item.threats.slice(0, 5).map((threat: UnifiedThreat) => (
                      <div
                        key={threat.id}
                        className="flex items-center justify-between gap-3 bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-mist-100 truncate font-medium">{threat.candidate.name}</p>
                          <p className="text-[11px] text-mist-500 capitalize mt-0.5">
                            {threat.platform_or_store.replace('_', ' ')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`text-sm font-bold tabular-nums ${riskStyles[threat.risk_level]}`}>
                            {threat.risk_score}
                          </span>
                          <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border capitalize ${statusStyles[threat.status]}`}>
                            {threat.status.replace('_', ' ')}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="card-surface p-5 sm:p-6 animate-rise">
          <h3 className="text-sm font-semibold text-mist-100 mb-4">Threat Severity Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { label: 'Critical', count: riskCounts.critical, icon: IconAlert, cls: 'text-red-300' },
              { label: 'High', count: riskCounts.high, icon: IconTrendUp, cls: 'text-orange-300' },
              { label: 'Medium', count: riskCounts.medium, icon: IconCircleDot, cls: 'text-amber-300' },
              { label: 'Low', count: riskCounts.low, icon: IconTarget, cls: 'text-emerald-300' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl p-4 flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${item.cls} shrink-0`} />
                  <div>
                    <p className={`text-xl font-bold tabular-nums ${item.cls}`}>{item.count}</p>
                    <p className="text-[11px] text-mist-500">{item.label}</p>
                  </div>
                </div>
              )
            })}
          </div>
          <p className="text-xs text-mist-500 mt-4 flex items-center gap-2">
            <IconClock className="w-3.5 h-3.5" />
            Data last refreshed: {lastUpdated}
          </p>
        </div>
      </div>
    </MainLayout>
  )
}

export default Monitoring
