import React from 'react'
import { UnifiedThreat, ThreatRiskLevel, ThreatStatus } from '../../models/unified-threat'

interface RiskSummaryCardsProps {
  threats: UnifiedThreat[]
}

const RiskSummaryCards = ({ threats }: RiskSummaryCardsProps) => {
  const total = threats.length
  const critical = threats.filter(t => t.risk_level === 'critical').length
  const high = threats.filter(t => t.risk_level === 'high').length
  const medium = threats.filter(t => t.risk_level === 'medium').length
  const low = threats.filter(t => t.risk_level === 'low').length
  const active = threats.filter(t => t.status === 'active').length

  const cards = [
    { label: 'Total Threats', value: total, color: 'bg-slate-800 border-slate-700 text-white' },
    { label: 'Critical', value: critical, color: 'bg-red-900/20 border-red-800 text-red-400' },
    { label: 'High', value: high, color: 'bg-orange-900/20 border-orange-800 text-orange-400' },
    { label: 'Medium', value: medium, color: 'bg-yellow-900/20 border-yellow-800 text-yellow-400' },
    { label: 'Low', value: low, color: 'bg-green-900/20 border-green-800 text-green-400' },
    { label: 'Active', value: active, color: 'bg-blue-900/20 border-blue-800 text-blue-400' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-lg border p-4 ${card.color}`}
        >
          <p className="text-xs font-medium opacity-80">{card.label}</p>
          <p className="text-2xl font-bold mt-1">{card.value}</p>
        </div>
      ))}
    </div>
  )
}

export default RiskSummaryCards
