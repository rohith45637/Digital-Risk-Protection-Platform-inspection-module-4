import React from 'react'
import { UnifiedThreat, ThreatRiskLevel, ThreatSourceType } from '../../models/unified-threat'
import { IconAlert, IconTrendUp, IconCircleDot, IconTarget, IconSocial, IconApps, IconCheckCircle } from '../icons'

interface RiskChartsProps {
  threats: UnifiedThreat[]
}

const riskMeta: Record<ThreatRiskLevel, { label: string; icon: (p: { className?: string }) => React.ReactNode; bar: string; text: string; dot: string }> = {
  critical: {
    label: 'Critical',
    icon: IconAlert,
    bar: 'bg-gradient-to-r from-red-500 to-rose-400',
    text: 'text-red-300',
    dot: 'bg-red-400',
  },
  high: {
    label: 'High',
    icon: IconTrendUp,
    bar: 'bg-gradient-to-r from-orange-500 to-amber-400',
    text: 'text-orange-300',
    dot: 'bg-orange-400',
  },
  medium: {
    label: 'Medium',
    icon: IconCircleDot,
    bar: 'bg-gradient-to-r from-amber-400 to-yellow-300',
    text: 'text-amber-300',
    dot: 'bg-amber-400',
  },
  low: {
    label: 'Low',
    icon: IconTarget,
    bar: 'bg-gradient-to-r from-emerald-500 to-teal-400',
    text: 'text-emerald-300',
    dot: 'bg-emerald-400',
  },
}

const RiskCharts = ({ threats }: RiskChartsProps) => {
  const total = threats.length || 1

  const riskCounts: Record<ThreatRiskLevel, number> = {
    critical: threats.filter(t => t.risk_level === 'critical').length,
    high: threats.filter(t => t.risk_level === 'high').length,
    medium: threats.filter(t => t.risk_level === 'medium').length,
    low: threats.filter(t => t.risk_level === 'low').length,
  }

  const sourceCounts: Record<ThreatSourceType, number> = {
    social: threats.filter(t => t.source_type === 'social').length,
    app_store: threats.filter(t => t.source_type === 'app_store').length,
    website: threats.filter(t => t.source_type === 'website').length,
  }

  const maxRisk = Math.max(riskCounts.critical, riskCounts.high, riskCounts.medium, riskCounts.low, 1)

  const overallScore = threats.length
    ? Math.round(threats.reduce((sum, t) => sum + t.risk_score, 0) / threats.length)
    : 0

  const overallLabel =
    overallScore >= 75 ? 'Severe' : overallScore >= 50 ? 'Elevated' : overallScore >= 25 ? 'Moderate' : 'Low'

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      <div className="card-surface p-5 sm:p-6 lg:col-span-1 animate-rise">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-sm font-semibold text-mist-100">Overall Risk</h3>
          <span className="text-[11px] font-medium text-mist-500 uppercase tracking-wider">Live</span>
        </div>
        <div className="flex flex-col items-center">
          <div className="relative w-36 h-36">
            <svg viewBox="0 0 120 120" className="w-36 h-36 -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(23,41,74,0.8)" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="url(#riskGauge)"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(overallScore / 100) * 326.7} 326.7`}
                className="transition-all duration-700"
              />
              <defs>
                <linearGradient id="riskGauge" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-mist-100 tracking-tight">{overallScore}</span>
              <span className="text-[11px] text-mist-500 mt-0.5">avg score</span>
            </div>
          </div>
          <span
            className={`mt-3 px-3 py-1 rounded-full text-xs font-semibold ${
              overallScore >= 75
                ? 'bg-red-500/15 text-red-300 border border-red-500/30'
                : overallScore >= 50
                  ? 'bg-orange-500/15 text-orange-300 border border-orange-500/30'
                  : overallScore >= 25
                    ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
            }`}
          >
            {overallLabel} risk posture
          </span>
          <p className="text-[11.5px] text-mist-500 text-center mt-3 leading-snug">
            Average risk score across {threats.length} detected threat{threats.length === 1 ? '' : 's'}
          </p>
        </div>
      </div>

      <div className="card-surface p-5 sm:p-6 lg:col-span-1 animate-rise" style={{ animationDelay: '80ms' }}>
        <h3 className="text-sm font-semibold text-mist-100 mb-5">Risk Level Distribution</h3>
        <div className="space-y-4">
          {(Object.entries(riskCounts) as [ThreatRiskLevel, number][]).map(([level, count]) => {
            const meta = riskMeta[level]
            const Icon = meta.icon
            const percentage = Math.round((count / total) * 100)
            const width = Math.max((count / maxRisk) * 100, count > 0 ? 8 : 0)
            return (
              <div key={level}>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="flex items-center gap-2 text-mist-300 font-medium">
                    <Icon className={`w-4 h-4 ${meta.text}`} />
                    {meta.label}
                  </span>
                  <span className="text-mist-400 tabular-nums">
                    <span className={`font-semibold ${meta.text}`}>{count}</span>
                    <span className="text-mist-500"> · {percentage}%</span>
                  </span>
                </div>
                <div className="w-full bg-abyss-800/80 rounded-full h-2 overflow-hidden">
                  <div
                    className={`${meta.bar} h-2 rounded-full transition-all duration-700 ${count === 0 ? 'opacity-0' : ''}`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
        <p className="text-[11.5px] text-mist-500 mt-5 leading-snug">
          Severity is calculated from detection signals, confidence, and threat classification.
        </p>
      </div>

      <div className="card-surface p-5 sm:p-6 lg:col-span-1 animate-rise" style={{ animationDelay: '160ms' }}>
        <h3 className="text-sm font-semibold text-mist-100 mb-5">Threat Sources</h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-2 text-mist-300 font-medium">
                <IconSocial className="w-4 h-4 text-pulse-300" />
                Social Media
              </span>
              <span className="text-mist-400 tabular-nums">
                <span className="font-semibold text-pulse-300">{sourceCounts.social}</span>
                <span className="text-mist-500"> · {Math.round((sourceCounts.social / total) * 100)}%</span>
              </span>
            </div>
            <div className="w-full bg-abyss-800/80 rounded-full h-2 overflow-hidden">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-pulse-500 to-cyan-300 transition-all duration-700"
                style={{ width: `${Math.max((sourceCounts.social / total) * 100, sourceCounts.social > 0 ? 8 : 0)}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="flex items-center gap-2 text-mist-300 font-medium">
                <IconApps className="w-4 h-4 text-royal-300" />
                App Stores
              </span>
              <span className="text-mist-400 tabular-nums">
                <span className="font-semibold text-royal-300">{sourceCounts.app_store}</span>
                <span className="text-mist-500"> · {Math.round((sourceCounts.app_store / total) * 100)}%</span>
              </span>
            </div>
            <div className="w-full bg-abyss-800/80 rounded-full h-2 overflow-hidden">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-royal-500 to-violet-400 transition-all duration-700"
                style={{ width: `${Math.max((sourceCounts.app_store / total) * 100, sourceCounts.app_store > 0 ? 8 : 0)}%` }}
              />
            </div>
          </div>
        </div>

        {sourceCounts.app_store === 0 && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-abyss-850/80 border border-abyss-700/50 px-3.5 py-3">
            <IconCheckCircle className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <p className="text-[12px] text-mist-400 leading-snug">
              No app threats detected across monitored app stores.
            </p>
          </div>
        )}
        {sourceCounts.social === 0 && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-abyss-850/80 border border-abyss-700/50 px-3.5 py-3">
            <IconCheckCircle className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <p className="text-[12px] text-mist-400 leading-snug">
              No social threats detected across monitored platforms.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RiskCharts
