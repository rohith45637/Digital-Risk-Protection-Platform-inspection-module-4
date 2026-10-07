import React from 'react'
import { UnifiedThreat } from '../../models/unified-threat'
import {
  IconThreats,
  IconAlert,
  IconTrendUp,
  IconMonitoring,
  IconAssets,
} from '../icons'

interface RiskSummaryCardsProps {
  threats: UnifiedThreat[]
  protectedAssets?: number | null
}

interface MetricCard {
  label: string
  value: string
  caption: string
  icon: (props: { className?: string }) => React.ReactNode
  accent: string
  iconBg: string
}

const RiskSummaryCards = ({ threats, protectedAssets }: RiskSummaryCardsProps) => {
  const total = threats.length
  const critical = threats.filter(t => t.risk_level === 'critical' && t.status === 'active').length
  const high = threats.filter(t => t.risk_level === 'high' && t.status === 'active').length
  const underMonitoring = threats.filter(t => t.status === 'active' || t.status === 'under_review').length

  const cards: MetricCard[] = [
    {
      label: 'Total Threats',
      value: String(total),
      caption: 'Across all monitored sources',
      icon: IconThreats,
      accent: 'text-mist-100',
      iconBg: 'bg-abyss-700/60 text-pulse-300 border-pulse-500/20',
    },
    {
      label: 'Critical Threats',
      value: String(critical),
      caption: critical > 0 ? 'Require immediate attention' : 'None currently active',
      icon: IconAlert,
      accent: critical > 0 ? 'text-red-300' : 'text-mist-100',
      iconBg:
        critical > 0
          ? 'bg-red-500/15 text-red-300 border-red-500/30'
          : 'bg-abyss-700/60 text-mist-400 border-abyss-600/40',
    },
    {
      label: 'High Risk',
      value: String(high),
      caption: high > 0 ? 'Active high-risk detections' : 'None currently active',
      icon: IconTrendUp,
      accent: high > 0 ? 'text-orange-300' : 'text-mist-100',
      iconBg:
        high > 0
          ? 'bg-orange-500/15 text-orange-300 border-orange-500/30'
          : 'bg-abyss-700/60 text-mist-400 border-abyss-600/40',
    },
    {
      label: 'Under Monitoring',
      value: String(underMonitoring),
      caption: 'Active or under review',
      icon: IconMonitoring,
      accent: 'text-mist-100',
      iconBg: 'bg-abyss-700/60 text-royal-300 border-royal-500/20',
    },
    {
      label: 'Protected Assets',
      value: protectedAssets === null || protectedAssets === undefined ? '—' : String(protectedAssets),
      caption: 'Verified official assets',
      icon: IconAssets,
      accent: 'text-mist-100',
      iconBg: 'bg-abyss-700/60 text-emerald-300 border-emerald-500/20',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <div
            key={card.label}
            className="card-surface card-surface-hover p-4 sm:p-5 animate-rise"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${card.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <p className={`text-2xl sm:text-[28px] font-bold mt-4 tracking-tight ${card.accent}`}>
              {card.value}
            </p>
            <p className="text-[13px] font-medium text-mist-200 mt-1">{card.label}</p>
            <p className="text-[11.5px] text-mist-500 mt-0.5 leading-snug">{card.caption}</p>
          </div>
        )
      })}
    </div>
  )
}

export default RiskSummaryCards
