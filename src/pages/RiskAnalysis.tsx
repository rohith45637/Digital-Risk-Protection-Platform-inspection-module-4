import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../ui/layout/MainLayout'
import RiskCharts from '../ui/dashboard/RiskCharts'
import { useThreatData } from '../ui/layout/ThreatProvider'
import { UnifiedThreat, ThreatRiskLevel } from '../models/unified-threat'
import { IconAlert, IconTrendUp, IconCircleDot, IconTarget, IconClock, IconArrowRight } from '../ui/icons'

const riskMeta: Record<ThreatRiskLevel, { label: string; icon: (p: { className?: string }) => React.ReactNode; text: string }> = {
  critical: { label: 'Critical', icon: IconAlert, text: 'text-red-300' },
  high: { label: 'High', icon: IconTrendUp, text: 'text-orange-300' },
  medium: { label: 'Medium', icon: IconCircleDot, text: 'text-amber-300' },
  low: { label: 'Low', icon: IconTarget, text: 'text-emerald-300' },
}

const RiskAnalysis = () => {
  const { threats, loading, error, refresh } = useThreatData()

  const topThreats = useMemo(
    () => [...threats].sort((a, b) => b.risk_score - a.risk_score).slice(0, 6),
    [threats],
  )

  const recentThreats = useMemo(
    () =>
      [...threats]
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 6),
    [threats],
  )

  const severityBreakdown = useMemo(() => {
    const levels: ThreatRiskLevel[] = ['critical', 'high', 'medium', 'low']
    const total = threats.length || 1
    return levels.map((level) => ({
      level,
      count: threats.filter(t => t.risk_level === level).length,
      percentage: Math.round((threats.filter(t => t.risk_level === level).length / total) * 100),
    }))
  }, [threats])

  if (loading) {
    return (
      <MainLayout>
        <div className="card-surface p-6 animate-rise">
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="skeleton h-16 rounded-xl" />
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
          <h3 className="text-base font-semibold text-mist-100">Risk analysis unavailable</h3>
          <p className="text-sm text-mist-400 mt-2 max-w-md mx-auto leading-relaxed">
            {error}. Check that your protection sources are running, then try again.
          </p>
          <button
            onClick={refresh}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pulse-500/15 hover:bg-pulse-500/25 text-sm font-semibold text-pulse-300 border border-pulse-500/30 transition-all focus-ring"
          >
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
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-royal-500 to-pulse-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconTrendUp className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                Risk <span className="text-gradient">Analysis</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Understand your overall risk posture. Severity is derived from detection signals,
                confidence scores, and threat classification across every monitored source.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="text-center px-4 py-2.5 rounded-xl bg-abyss-850/70 border border-abyss-700/50">
                <p className="text-xl font-bold text-mist-100 tabular-nums">{threats.length}</p>
                <p className="text-[10px] text-mist-500 uppercase tracking-wider mt-0.5">Total</p>
              </div>
              <div className="text-center px-4 py-2.5 rounded-xl bg-abyss-850/70 border border-abyss-700/50">
                <p className="text-xl font-bold text-red-300 tabular-nums">
                  {threats.filter(t => t.risk_level === 'critical').length}
                </p>
                <p className="text-[10px] text-mist-500 uppercase tracking-wider mt-0.5">Critical</p>
              </div>
              <div className="text-center px-4 py-2.5 rounded-xl bg-abyss-850/70 border border-abyss-700/50">
                <p className="text-xl font-bold text-orange-300 tabular-nums">
                  {threats.filter(t => t.risk_level === 'high').length}
                </p>
                <p className="text-[10px] text-mist-500 uppercase tracking-wider mt-0.5">High</p>
              </div>
            </div>
          </div>
        </div>

        <RiskCharts threats={threats} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="card-surface p-5 sm:p-6 animate-rise">
            <h3 className="text-sm font-semibold text-mist-100 mb-4">Severity Breakdown</h3>
            <div className="space-y-3.5">
              {severityBreakdown.map(({ level, count, percentage }) => {
                const meta = riskMeta[level]
                const Icon = meta.icon
                return (
                  <div key={level} className="flex items-center gap-3.5">
                    <div className={`w-9 h-9 rounded-lg bg-abyss-800/80 border border-abyss-700/60 flex items-center justify-center shrink-0`}>
                      <Icon className={`w-4.5 h-4.5 ${meta.text}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-sm font-medium text-mist-200">{meta.label}</span>
                        <span className="text-xs text-mist-400 tabular-nums">
                          <span className={`font-semibold ${meta.text}`}>{count}</span>
                          <span className="text-mist-500"> · {percentage}%</span>
                        </span>
                      </div>
                      <div className="w-full bg-abyss-800/80 rounded-full h-2 overflow-hidden">
                        <div
                          className={`h-2 rounded-full transition-all duration-700 ${
                            level === 'critical'
                              ? 'bg-gradient-to-r from-red-500 to-rose-400'
                              : level === 'high'
                                ? 'bg-gradient-to-r from-orange-500 to-amber-400'
                                : level === 'medium'
                                  ? 'bg-gradient-to-r from-amber-400 to-yellow-300'
                                  : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: '80ms' }}>
            <h3 className="text-sm font-semibold text-mist-100 mb-4">Highest Risk Threats</h3>
            {topThreats.length === 0 ? (
              <p className="text-sm text-mist-500 py-8 text-center">No threats detected. Your risk posture is clear.</p>
            ) : (
              <div className="space-y-2.5">
                {topThreats.map((threat: UnifiedThreat) => {
                  const meta = riskMeta[threat.risk_level]
                  const Icon = meta.icon
                  return (
                    <div
                      key={threat.id}
                      className="flex items-center gap-3.5 rounded-xl bg-abyss-850/70 border border-abyss-700/50 px-4 py-3"
                    >
                      <Icon className={`w-5 h-5 shrink-0 ${meta.text}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-mist-100 truncate">{threat.candidate.name}</p>
                        <p className="text-[11px] text-mist-500 capitalize">
                          {threat.classification.replace('_', ' ')} · {threat.source_type === 'social' ? 'Social' : 'App Store'}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className={`text-lg font-bold tabular-nums ${meta.text}`}>{threat.risk_score}</p>
                        <p className="text-[10px] text-mist-500 uppercase tracking-wider">{meta.label}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <div className="card-surface p-5 sm:p-6 animate-rise">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-mist-100">Recent Activity</h3>
            <Link
              to="/threats"
              className="text-xs font-medium text-pulse-300 hover:text-pulse-200 inline-flex items-center gap-1 transition-colors"
            >
              View all threats
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {recentThreats.length === 0 ? (
            <p className="text-sm text-mist-500 py-6 text-center">No recent activity to display.</p>
          ) : (
            <div className="space-y-1">
              {recentThreats.map((threat: UnifiedThreat) => (
                <div
                  key={threat.id}
                  className="flex items-center gap-3.5 px-3 py-2.5 rounded-lg hover:bg-abyss-850/60 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-abyss-800/80 border border-abyss-700/60 flex items-center justify-center shrink-0">
                    <IconClock className="w-4 h-4 text-mist-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-mist-200 truncate">
                      {threat.candidate.name}
                      <span className="text-mist-500 font-normal"> — {threat.classification.replace('_', ' ')}</span>
                    </p>
                    <p className="text-[11px] text-mist-500">
                      {threat.source_type === 'social' ? 'Social Media' : 'App Store'} · {new Date(threat.created_at).toLocaleString()}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${riskMeta[threat.risk_level].text} bg-abyss-800/80 border border-abyss-700/60`}
                  >
                    {riskMeta[threat.risk_level].label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default RiskAnalysis
