import React from 'react'
import { UnifiedThreat } from '../../models/unified-threat'

interface RiskChartsProps {
  threats: UnifiedThreat[]
}

const RiskCharts = ({ threats }: RiskChartsProps) => {
  const total = threats.length || 1

  const riskCounts = {
    critical: threats.filter(t => t.risk_level === 'critical').length,
    high: threats.filter(t => t.risk_level === 'high').length,
    medium: threats.filter(t => t.risk_level === 'medium').length,
    low: threats.filter(t => t.risk_level === 'low').length,
  }

  const sourceCounts = {
    social: threats.filter(t => t.source_type === 'social').length,
    app_store: threats.filter(t => t.source_type === 'app_store').length,
  }

  const maxRisk = Math.max(riskCounts.critical, riskCounts.high, riskCounts.medium, riskCounts.low, 1)

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Risk Level Distribution</h3>
        <div className="space-y-3">
          {Object.entries(riskCounts).map(([level, count]) => {
            const percentage = Math.round((count / total) * 100)
            const width = Math.max((count / maxRisk) * 100, 2)
            const colors: Record<string, string> = {
              critical: 'bg-red-500',
              high: 'bg-orange-500',
              medium: 'bg-yellow-500',
              low: 'bg-green-500',
            }
            return (
              <div key={level}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400 capitalize">{level}</span>
                  <span className="text-slate-300">{count} ({percentage}%)</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div
                    className={`${colors[level]} h-2 rounded-full transition-all`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <h3 className="text-sm font-medium text-slate-300 mb-4">Source Distribution</h3>
        <div className="space-y-3">
          {Object.entries(sourceCounts).map(([source, count]) => {
            const percentage = Math.round((count / total) * 100)
            const width = Math.max((count / total) * 100, 2)
            const colors: Record<string, string> = {
              social: 'bg-blue-500',
              app_store: 'bg-purple-500',
            }
            const labels: Record<string, string> = {
              social: 'Social Media',
              app_store: 'App Store',
            }
            return (
              <div key={source}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">{labels[source] || source}</span>
                  <span className="text-slate-300">{count} ({percentage}%)</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div
                    className={`${colors[source]} h-2 rounded-full transition-all`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default RiskCharts
