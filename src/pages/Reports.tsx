import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../ui/layout/MainLayout'
import { useThreatData } from '../ui/layout/ThreatProvider'
import { UnifiedThreat, ThreatRiskLevel } from '../models/unified-threat'
import {
  IconReports,
  IconAlert,
  IconSocial,
  IconApps,
  IconClock,
  IconRefresh,
  IconArrowRight,
} from '../ui/icons'

const riskStyles: Record<ThreatRiskLevel, { label: string; pill: string; text: string }> = {
  critical: { label: 'Critical', pill: 'bg-red-500/15 text-red-300 border-red-500/30', text: 'text-red-300' },
  high: { label: 'High', pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30', text: 'text-orange-300' },
  medium: { label: 'Medium', pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30', text: 'text-amber-300' },
  low: { label: 'Low', pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', text: 'text-emerald-300' },
}

const Reports = () => {
  const { threats, loading, error, refresh } = useThreatData()

  const stats = useMemo(() => {
    const total = threats.length
    const active = threats.filter(t => t.status === 'active').length
    const resolved = threats.filter(t => t.status === 'resolved').length
    const social = threats.filter(t => t.source_type === 'social').length
    const appStore = threats.filter(t => t.source_type === 'app_store').length
    const severity: Record<ThreatRiskLevel, number> = {
      critical: threats.filter(t => t.risk_level === 'critical').length,
      high: threats.filter(t => t.risk_level === 'high').length,
      medium: threats.filter(t => t.risk_level === 'medium').length,
      low: threats.filter(t => t.risk_level === 'low').length,
    }
    const classifications = threats.reduce<Record<string, number>>((acc, t) => {
      acc[t.classification] = (acc[t.classification] || 0) + 1
      return acc
    }, {})
    const topClassifications = Object.entries(classifications)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
    const recent = [...threats]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 6)
    return { total, active, resolved, social, appStore, severity, topClassifications, recent }
  }, [threats])

  if (loading) {
    return (
      <MainLayout>
        <div className="card-surface p-6 animate-rise">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="skeleton h-20 rounded-xl" />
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
          <h3 className="text-base font-semibold text-mist-100">Reports unavailable</h3>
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

  const severityTotal = stats.severity.critical + stats.severity.high + stats.severity.medium + stats.severity.low || 1

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface p-6 sm:p-7 animate-rise">
          <div className="flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-500 to-royal-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconReports className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                Security <span className="text-gradient">Intelligence</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Risk summaries and threat intelligence built from your live protection data.
              </p>
            </div>
            <button
              onClick={refresh}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-abyss-800 hover:bg-abyss-700/70 text-sm font-medium text-mist-200 border border-abyss-700/70 transition-all focus-ring shrink-0"
            >
              <IconRefresh className="w-4 h-4" />
              Refresh Data
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'Total Threats', value: stats.total, caption: 'All detected threats', cls: 'text-mist-100' },
            { label: 'Active', value: stats.active, caption: 'Currently being handled', cls: 'text-red-300' },
            { label: 'Resolved', value: stats.resolved, caption: 'Remediated threats', cls: 'text-emerald-300' },
            { label: 'Detection Rate', value: `${stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0}%`, caption: 'Share still active', cls: 'text-pulse-300' },
          ].map((stat, index) => (
            <div key={stat.label} className="card-surface card-surface-hover p-4 sm:p-5 animate-rise" style={{ animationDelay: `${index * 60}ms` }}>
              <p className={`text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${stat.cls}`}>{stat.value}</p>
              <p className="text-[13px] font-medium text-mist-200 mt-1.5">{stat.label}</p>
              <p className="text-[11.5px] text-mist-500 mt-0.5">{stat.caption}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="card-surface p-5 sm:p-6 animate-rise">
            <h3 className="text-sm font-semibold text-mist-100 mb-5">Risk Summary</h3>
            <div className="space-y-4">
              {(Object.entries(stats.severity) as [ThreatRiskLevel, number][]).map(([level, count]) => {
                const meta = riskStyles[level]
                const percentage = Math.round((count / severityTotal) * 100)
                return (
                  <div key={level} className="flex items-center gap-4">
                    <span className={`w-20 text-xs font-semibold ${meta.text}`}>{meta.label}</span>
                    <div className="flex-1 h-2.5 bg-abyss-800/80 rounded-full overflow-hidden">
                      <div
                        className={`h-2.5 rounded-full transition-all duration-700 ${
                          level === 'critical'
                            ? 'bg-gradient-to-r from-red-500 to-rose-400'
                            : level === 'high'
                              ? 'bg-gradient-to-r from-orange-500 to-amber-400'
                              : level === 'medium'
                                ? 'bg-gradient-to-r from-amber-400 to-yellow-300'
                                : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                        }`}
                        style={{ width: `${Math.max(percentage, count > 0 ? 4 : 0)}%` }}
                      />
                    </div>
                    <span className="w-24 text-right text-xs text-mist-400 tabular-nums">
                      <span className={`font-semibold ${meta.text}`}>{count}</span>
                      <span className="text-mist-500"> · {percentage}%</span>
                    </span>
                  </div>
                )
              })}
            </div>
            <p className="text-[11.5px] text-mist-500 mt-5 leading-relaxed">
              Distribution of all detected threats by severity level. Critical and high severity threats should be prioritized for remediation.
            </p>
          </div>

          <div className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: '80ms' }}>
            <h3 className="text-sm font-semibold text-mist-100 mb-5">Source Summary</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-4 rounded-xl bg-abyss-850/70 border border-abyss-700/50 p-4">
                <div className="w-10 h-10 rounded-lg bg-pulse-500/10 border border-pulse-500/25 flex items-center justify-center shrink-0">
                  <IconSocial className="w-5 h-5 text-pulse-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-mist-100">Social Media</p>
                  <p className="text-[11px] text-mist-500">Impersonation and suspicious accounts</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-pulse-300 tabular-nums">{stats.social}</p>
                  <p className="text-[10px] text-mist-500 uppercase tracking-wider">threats</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-xl bg-abyss-850/70 border border-abyss-700/50 p-4">
                <div className="w-10 h-10 rounded-lg bg-royal-500/10 border border-royal-500/25 flex items-center justify-center shrink-0">
                  <IconApps className="w-5 h-5 text-royal-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-mist-100">App Stores</p>
                  <p className="text-[11px] text-mist-500">Suspicious and impersonating apps</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-royal-300 tabular-nums">{stats.appStore}</p>
                  <p className="text-[10px] text-mist-500 uppercase tracking-wider">threats</p>
                </div>
              </div>
            </div>
            {stats.appStore === 0 && (
              <p className="text-[11.5px] text-mist-500 mt-4 leading-relaxed">
                No app store threats detected. Monitored app sources are currently clear.
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="card-surface p-5 sm:p-6 animate-rise">
            <h3 className="text-sm font-semibold text-mist-100 mb-4">Threat Types</h3>
            {stats.topClassifications.length === 0 ? (
              <p className="text-sm text-mist-500 py-6 text-center">No threat data available.</p>
            ) : (
              <div className="space-y-2.5">
                {stats.topClassifications.map(([classification, count]) => (
                  <div
                    key={classification}
                    className="flex items-center justify-between rounded-xl bg-abyss-850/70 border border-abyss-700/50 px-4 py-3"
                  >
                    <span className="text-sm text-mist-200 capitalize">{classification.replace('_', ' ')}</span>
                    <span className="text-sm font-semibold text-mist-100 tabular-nums">{count}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: '80ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-mist-100">Recent Activity</h3>
              <Link
                to="/threats"
                className="text-xs font-medium text-pulse-300 hover:text-pulse-200 inline-flex items-center gap-1 transition-colors"
              >
                View all
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {stats.recent.length === 0 ? (
              <p className="text-sm text-mist-500 py-6 text-center">No recent activity.</p>
            ) : (
              <div className="space-y-1">
                {stats.recent.map((threat: UnifiedThreat) => {
                  const meta = riskStyles[threat.risk_level]
                  return (
                    <div
                      key={threat.id}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-abyss-850/60 transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-mist-200 truncate">{threat.candidate.name}</p>
                        <p className="text-[11px] text-mist-500 flex items-center gap-1.5 mt-0.5">
                          <IconClock className="w-3 h-3" />
                          {new Date(threat.created_at).toLocaleString()}
                        </p>
                      </div>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${meta.pill}`}>
                        {meta.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default Reports
