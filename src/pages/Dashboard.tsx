import React, { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../ui/layout/MainLayout'
import RiskSummaryCards from '../ui/dashboard/RiskSummaryCards'
import RiskCharts from '../ui/dashboard/RiskCharts'
import ThreatFilters from '../ui/filters/ThreatFilters'
import ThreatTable from '../ui/dashboard/ThreatTable'
import ThreatDetails from '../ui/dashboard/ThreatDetails'
import { useThreatData } from '../ui/layout/ThreatProvider'
import { FilterState } from '../ui/filters/ThreatFilters'
import { UnifiedThreat, ThreatStatus } from '../models/unified-threat'
import { brandService } from '../services/brand.service'
import {
  IconShield,
  IconAlert,
  IconApps,
  IconScan,
  IconEye,
  IconArrowRight,
  IconSparkles,
  IconServer,
  IconTarget,
  IconGlobe,
  IconLink,
} from '../ui/icons'

interface Insight {
  priority: 'Critical' | 'High' | 'Medium' | 'Low'
  tone: 'critical' | 'high' | 'medium' | 'low'
  title: string
  reason: string
  actionLabel: string
  href: string
}

const insightStyles = {
  critical: { badge: 'bg-red-500/15 text-red-300 border-red-500/30', bar: 'bg-red-400' },
  high: { badge: 'bg-orange-500/15 text-orange-300 border-orange-500/30', bar: 'bg-orange-400' },
  medium: { badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30', bar: 'bg-amber-400' },
  low: { badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', bar: 'bg-emerald-400' },
} as const

const friendlySourceName = (name: string) => {
  if (name.toLowerCase().includes('brand')) return 'Brand Protection'
  if (name.toLowerCase().includes('social')) return 'Social Monitoring'
  if (name.toLowerCase().includes('app')) return 'App Protection'
  return name
}

const Dashboard = () => {
  const { threats, loading, error, refresh: _refresh, updateStatus, sourceHealth, lastSync } = useThreatData()
  const [selectedThreat, setSelectedThreat] = useState<UnifiedThreat | null>(null)
  const [filters, setFilters] = useState<FilterState>({})
  const [statusMessage, setStatusMessage] = useState<string | null>(null)
  const [protectedAssets, setProtectedAssets] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false
    brandService
      .getBrand()
      .then((profile) => {
        if (cancelled) return
        const accounts = Array.isArray(profile.official_social_accounts) ? profile.official_social_accounts.length : 0
        const apps = Array.isArray(profile.official_mobile_apps) ? profile.official_mobile_apps.length : 0
        setProtectedAssets(accounts + apps)
      })
      .catch(() => {
        if (!cancelled) setProtectedAssets(null)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const filteredThreats = useMemo(() => {
    let result = threats

    if (filters.source_type) {
      result = result.filter(t => t.source_type === filters.source_type)
    }
    if (filters.risk_level) {
      result = result.filter(t => t.risk_level === filters.risk_level)
    }
    if (filters.status) {
      result = result.filter(t => t.status === filters.status)
    }
    if (filters.query) {
      const query = filters.query.toLowerCase()
      result = result.filter(
        t =>
          t.candidate.name.toLowerCase().includes(query) ||
          t.candidate.username?.toLowerCase().includes(query) ||
          t.brand_id.toLowerCase().includes(query) ||
          t.classification.toLowerCase().includes(query) ||
          t.reasons.some(r => r.toLowerCase().includes(query)) ||
          t.platform_or_store.toLowerCase().includes(query),
      )
    }

    return result
  }, [threats, filters])

  const insights = useMemo<Insight[]>(() => {
    const list: Insight[] = []
    const active = threats.filter(t => t.status === 'active')

    const criticalActive = active.filter(t => t.risk_level === 'critical')
    if (criticalActive.length > 0) {
      list.push({
        priority: 'Critical',
        tone: 'critical',
        title: 'Critical threats require immediate attention',
        reason: `${criticalActive.length} critical threat${criticalActive.length === 1 ? '' : 's'} currently active across your monitored sources.`,
        actionLabel: 'Review critical threats',
        href: '/threats',
      })
    }

    const highImpersonation = active.filter(t => t.risk_level === 'high' && t.classification === 'impersonation')
    if (highImpersonation.length > 0) {
      list.push({
        priority: 'High',
        tone: 'high',
        title: 'High-risk impersonation detected',
        reason: `${highImpersonation.length} high-risk impersonation account${highImpersonation.length === 1 ? '' : 's'} need${highImpersonation.length === 1 ? 's' : ''} verification against your official assets.`,
        actionLabel: 'Review impersonation threats',
        href: '/threats',
      })
    }

    const socialActive = active.filter(t => t.source_type === 'social')
    if (socialActive.length > 0 && list.length < 3) {
      list.push({
        priority: 'Medium',
        tone: 'medium',
        title: 'Social media activity needs monitoring',
        reason: `${socialActive.length} active social threat${socialActive.length === 1 ? '' : 's'} detected across monitored platforms.`,
        actionLabel: 'View social threats',
        href: '/social/threats',
      })
    }

    const appThreats = threats.filter(t => t.source_type === 'app_store')
    if (appThreats.length === 0) {
      list.push({
        priority: 'Low',
        tone: 'low',
        title: 'No app store threats detected',
        reason: 'Monitored app sources currently show no suspicious or impersonating applications.',
        actionLabel: 'Open App Protection',
        href: '/apps',
      })
    }

    if (list.length === 0) {
      list.push({
        priority: 'Low',
        tone: 'low',
        title: 'No active threats detected',
        reason: 'All monitored sources are clear. Continue routine monitoring to stay protected.',
        actionLabel: 'View monitoring status',
        href: '/monitoring',
      })
    }

    return list.slice(0, 4)
  }, [threats])

  const handleStatusChange = async (id: string, status: ThreatStatus) => {
    try {
      await updateStatus(id, status)
      setStatusMessage(`Status updated to ${status.replace('_', ' ')}`)
      setTimeout(() => setStatusMessage(null), 3000)
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Failed to update status')
      setTimeout(() => setStatusMessage(null), 5000)
    }
  }

  const recommendedActions = [
    { label: 'Review Critical Threats', description: 'Prioritized queue of critical detections', href: '/threats', icon: IconAlert },
    { label: 'Run Social Scan', description: 'Scan social platforms for new impersonators', href: '/social', icon: IconScan },
    { label: 'Review App Threats', description: 'Check suspicious apps in app stores', href: '/apps/threats', icon: IconApps },
    { label: 'View Latest Detections', description: 'Most recent social media detections', href: '/social/threats', icon: IconEye },
    { label: 'Manage Brand Assets', description: 'Verify your official asset baseline', href: '/brand/assets', icon: IconShield },
  ]

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface relative overflow-hidden p-6 sm:p-7 animate-rise">
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-pulse-500/10 blur-[80px]" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-royal-500/10 blur-[80px]" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-500 to-royal-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconShield className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                Digital Risk <span className="text-gradient">Overview</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Protect your brand from impersonation, suspicious accounts, and malicious applications.
                Everything below reflects live data from your protection sources.
              </p>
            </div>
            {lastSync && (
              <div className="flex items-center gap-2 text-xs text-mist-500 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-soft-pulse" />
                Synced {lastSync.toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>

        {sourceHealth.length > 0 && (
          <div className="card-surface px-5 py-4 animate-rise" style={{ animationDelay: '40ms' }}>
            <div className="flex items-center gap-2 mb-3">
              <IconServer className="w-4 h-4 text-pulse-400" />
              <h3 className="text-xs font-semibold text-mist-300 uppercase tracking-wider">Protection Sources</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {sourceHealth.map((src) => (
                <span
                  key={src.name}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
                    src.available
                      ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-300'
                      : 'bg-red-500/10 border-red-500/25 text-red-300'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${src.available ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  {friendlySourceName(src.name)}
                  <span className="text-mist-500 font-normal">{src.available ? 'Online' : 'Offline'}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {statusMessage && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-sm text-emerald-300 animate-rise">
            {statusMessage}
          </div>
        )}

        <RiskSummaryCards threats={filteredThreats} protectedAssets={protectedAssets} />

        <RiskCharts threats={filteredThreats} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="card-surface p-5 sm:p-6 animate-rise">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pulse-500/20 to-royal-500/20 border border-pulse-500/25 flex items-center justify-center">
                <IconSparkles className="w-4 h-4 text-pulse-300" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-mist-100">AI Risk Insights</h3>
                <p className="text-[11px] text-mist-500">Generated from live threat data</p>
              </div>
            </div>
            <div className="space-y-3">
              {insights.map((insight) => {
                const style = insightStyles[insight.tone]
                return (
                  <div
                    key={insight.title}
                    className="relative rounded-xl bg-abyss-850/70 border border-abyss-700/50 p-4 overflow-hidden"
                  >
                    <span className={`absolute left-0 top-0 bottom-0 w-[3px] ${style.bar}`} />
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border ${style.badge}`}>
                        {insight.priority}
                      </span>
                      <Link
                        to={insight.href}
                        className="text-[11px] font-medium text-pulse-300 hover:text-pulse-200 inline-flex items-center gap-1 transition-colors"
                      >
                        {insight.actionLabel}
                        <IconArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <p className="text-sm font-semibold text-mist-100">{insight.title}</p>
                    <p className="text-xs text-mist-400 mt-1 leading-relaxed">{insight.reason}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: '40ms' }}>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pulse-500/20 to-royal-500/20 border border-pulse-500/25 flex items-center justify-center">
                <IconSparkles className="w-4 h-4 text-pulse-300" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-mist-100">Quick Security Checks</h3>
                <p className="text-[11px] text-mist-500">Scan suspicious targets instantly</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { label: 'Website Scanner', description: 'Check a suspicious website', href: '/website-scanner', icon: IconGlobe },
                { label: 'App Scanner', description: 'Check a suspicious application', href: '/app-scanner', icon: IconLink },
              ].map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.label}
                    to={action.href}
                    className="group flex items-center gap-3.5 rounded-xl bg-abyss-850/70 hover:bg-abyss-800/80 border border-abyss-700/50 hover:border-pulse-500/30 p-4 transition-all duration-200"
                  >
                    <div className="w-10 h-10 rounded-lg bg-abyss-700/60 border border-abyss-600/50 group-hover:border-pulse-500/30 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-5 h-5 text-pulse-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-mist-100 group-hover:text-pulse-200 transition-colors">
                        {action.label}
                      </p>
                      <p className="text-[11px] text-mist-500 truncate">{action.description}</p>
                    </div>
                    <IconArrowRight className="w-4 h-4 text-mist-600 group-hover:text-pulse-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: '80ms' }}>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pulse-500/20 to-royal-500/20 border border-pulse-500/25 flex items-center justify-center">
                <IconTarget className="w-4 h-4 text-pulse-300" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-mist-100">Recommended Actions</h3>
                <p className="text-[11px] text-mist-500">Next steps based on current data</p>
              </div>
            </div>
            <div className="space-y-2">
              {recommendedActions.map((action) => {
                const Icon = action.icon
                return (
                  <Link
                    key={action.label}
                    to={action.href}
                    className="group flex items-center gap-3.5 rounded-xl bg-abyss-850/70 hover:bg-abyss-800/80 border border-abyss-700/50 hover:border-pulse-500/30 p-3.5 transition-all duration-200"
                  >
                    <div className="w-9 h-9 rounded-lg bg-abyss-700/60 border border-abyss-600/50 group-hover:border-pulse-500/30 flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-4.5 h-4.5 text-pulse-300" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-mist-100 group-hover:text-pulse-200 transition-colors">
                        {action.label}
                      </p>
                      <p className="text-[11.5px] text-mist-500 truncate">{action.description}</p>
                    </div>
                    <IconArrowRight className="w-4 h-4 text-mist-600 group-hover:text-pulse-300 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        <ThreatFilters
          filters={filters}
          onFilterChange={setFilters}
          onSearch={(query) => setFilters(prev => ({ ...prev, query }))}
        />

        <ThreatTable
          threats={filteredThreats}
          loading={loading}
          error={error}
          onSelectThreat={setSelectedThreat}
          onStatusChange={handleStatusChange}
        />

        {selectedThreat && (
          <ThreatDetails
            threat={selectedThreat}
            onClose={() => setSelectedThreat(null)}
            onStatusChange={handleStatusChange}
          />
        )}
      </div>
    </MainLayout>
  )
}

export default Dashboard
