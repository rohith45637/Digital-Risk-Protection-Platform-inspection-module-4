import React, { useState } from 'react'
import { UnifiedThreat, ThreatRiskLevel, ThreatStatus } from '../../models/unified-threat'
import {
  IconAlert,
  IconTrendUp,
  IconCircleDot,
  IconTarget,
  IconSocial,
  IconApps,
  IconChevronDown,
  IconEye,
} from '../icons'

interface ThreatTableProps {
  threats: UnifiedThreat[]
  loading: boolean
  error: string | null
  onSelectThreat: (threat: UnifiedThreat) => void
  onStatusChange: (id: string, status: ThreatStatus) => void
  emptyTitle?: string
  emptyDescription?: string
}

const riskStyles: Record<ThreatRiskLevel, { pill: string; icon: (p: { className?: string }) => React.ReactNode; label: string }> = {
  critical: { pill: 'bg-red-500/15 text-red-300 border-red-500/30', icon: IconAlert, label: 'Critical' },
  high: { pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30', icon: IconTrendUp, label: 'High' },
  medium: { pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30', icon: IconCircleDot, label: 'Medium' },
  low: { pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', icon: IconTarget, label: 'Low' },
}

const statusStyles: Record<ThreatStatus, string> = {
  active: 'bg-red-500/10 text-red-300 border-red-500/25',
  under_review: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  resolved: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  dismissed: 'bg-abyss-700/60 text-mist-400 border-abyss-600/50',
}

const confidenceStyles = {
  high: 'text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
  medium: 'text-amber-300 bg-amber-500/10 border-amber-500/25',
  low: 'text-mist-400 bg-abyss-700/60 border-abyss-600/50',
} as const

const ThreatTable = ({
  threats,
  loading,
  error,
  onSelectThreat,
  onStatusChange,
  emptyTitle = 'No threats found',
  emptyDescription = 'Try adjusting your filters or search query.',
}: ThreatTableProps) => {
  const [sortField, setSortField] = useState<string>('created_at')
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 10

  const sortedThreats = [...threats].sort((a, b) => {
    const aVal = a[sortField as keyof UnifiedThreat]
    const bVal = b[sortField as keyof UnifiedThreat]
    if (aVal === undefined || bVal === undefined) return 0
    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1
    return 0
  })

  const totalPages = Math.max(1, Math.ceil(sortedThreats.length / pageSize))
  const start = (currentPage - 1) * pageSize
  const paginatedThreats = sortedThreats.slice(start, start + pageSize)

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('desc')
    }
  }

  if (error) {
    return (
      <div className="card-surface p-8 text-center animate-rise">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-4">
          <IconAlert className="w-6 h-6 text-red-300" />
        </div>
        <p className="text-sm font-medium text-mist-100">Unable to load threats</p>
        <p className="text-xs text-mist-500 mt-1.5 max-w-md mx-auto leading-relaxed">
          {error}. Check that your protection sources are running, then try again.
        </p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="card-surface p-5 animate-rise" aria-label="Loading threats">
        <div className="space-y-3">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className="skeleton h-10 w-10 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="skeleton h-3.5 w-1/3" />
                <div className="skeleton h-3 w-1/4" />
              </div>
              <div className="skeleton h-6 w-20 rounded-full shrink-0 hidden sm:block" />
              <div className="skeleton h-6 w-24 rounded-full shrink-0 hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (threats.length === 0) {
    return (
      <div className="card-surface p-10 text-center animate-rise">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-4">
          <IconTarget className="w-7 h-7 text-emerald-300" />
        </div>
        <p className="text-sm font-semibold text-mist-100">{emptyTitle}</p>
        <p className="text-xs text-mist-500 mt-1.5 max-w-sm mx-auto leading-relaxed">{emptyDescription}</p>
      </div>
    )
  }

  const thClass =
    'text-left px-4 py-3 text-[11px] font-semibold text-mist-500 uppercase tracking-[0.08em]'

  return (
    <div className="card-surface overflow-hidden animate-rise">
      <div className="flex items-center justify-between px-5 py-4 border-b border-abyss-700/50">
        <h3 className="text-sm font-semibold text-mist-100">
          Detected Threats
          <span className="ml-2 text-xs font-medium text-mist-500">{threats.length} total</span>
        </h3>
        <p className="text-[11px] text-mist-500 hidden sm:block">Select a row to view full details</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[860px]">
          <thead>
            <tr className="border-b border-abyss-700/50 bg-abyss-900/60">
              <th className={`${thClass} cursor-pointer hover:text-pulse-300 transition-colors`} onClick={() => handleSort('candidate.name')}>
                Threat
              </th>
              <th className={thClass}>Source</th>
              <th className={`${thClass} hidden lg:table-cell`}>Platform / Store</th>
              <th className={`${thClass} hidden md:table-cell`}>Brand</th>
              <th className={`${thClass} cursor-pointer hover:text-pulse-300 transition-colors`} onClick={() => handleSort('risk_score')}>
                Risk
              </th>
              <th className={`${thClass} hidden xl:table-cell`}>Confidence</th>
              <th className={`${thClass} hidden lg:table-cell`}>Classification</th>
              <th className={thClass}>Status</th>
              <th className={`${thClass} hidden md:table-cell`}>Detected</th>
              <th className={`${thClass} text-right`}>Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-abyss-700/40">
            {paginatedThreats.map((threat) => {
              const risk = riskStyles[threat.risk_level]
              const RiskIcon = risk.icon
              return (
                <tr
                  key={threat.id}
                  className="hover:bg-abyss-800/50 transition-colors cursor-pointer group"
                  onClick={() => onSelectThreat(threat)}
                >
                  <td className="px-4 py-3.5">
                    <div className="flex flex-col">
                      <span className="font-medium text-mist-100 group-hover:text-pulse-200 transition-colors">
                        {threat.candidate.name}
                      </span>
                      <span className="text-[11px] text-mist-500 mt-0.5 font-mono">{threat.id}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-xs text-mist-300">
                      {threat.source_type === 'social' ? (
                        <IconSocial className="w-3.5 h-3.5 text-pulse-400" />
                      ) : (
                        <IconApps className="w-3.5 h-3.5 text-royal-400" />
                      )}
                      {threat.source_type === 'social' ? 'Social' : 'App Store'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <span className="text-xs text-mist-400 capitalize">{threat.platform_or_store.replace('_', ' ')}</span>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <span className="text-xs text-mist-400">{threat.brand_id}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${risk.pill}`}>
                        <RiskIcon className="w-3 h-3" />
                        {risk.label}
                      </span>
                      <span className="text-xs font-semibold text-mist-200 tabular-nums">{threat.risk_score}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden xl:table-cell">
                    <span className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-medium border capitalize ${confidenceStyles[threat.confidence]}`}>
                      {threat.confidence}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <span className="text-xs text-mist-400 capitalize">{threat.classification.replace('_', ' ')}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-medium border capitalize ${statusStyles[threat.status]}`}>
                      {threat.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <span className="text-xs text-mist-500">{new Date(threat.created_at).toLocaleDateString()}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          onSelectThreat(threat)
                        }}
                        className="p-1.5 rounded-lg text-mist-500 hover:text-pulse-300 hover:bg-abyss-700/60 transition-colors focus-ring"
                        aria-label={`View details for ${threat.candidate.name}`}
                      >
                        <IconEye className="w-4 h-4" />
                      </button>
                      <div className="relative">
                        <select
                          value={threat.status}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => {
                            e.stopPropagation()
                            onStatusChange(threat.id, e.target.value as ThreatStatus)
                          }}
                          className="appearance-none bg-abyss-850 border border-abyss-700/70 rounded-lg pl-2.5 pr-7 py-1.5 text-[11px] font-medium text-mist-200 focus:outline-none focus:border-pulse-500/60 cursor-pointer transition-colors"
                          aria-label={`Change status for ${threat.candidate.name}`}
                        >
                          <option value="active">Active</option>
                          <option value="under_review">Investigating</option>
                          <option value="resolved">Resolved</option>
                          <option value="dismissed">Dismissed</option>
                        </select>
                        <IconChevronDown className="w-3.5 h-3.5 text-mist-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-abyss-700/50">
          <p className="text-xs text-mist-500">
            Showing <span className="text-mist-300 font-medium">{start + 1}</span>–
            <span className="text-mist-300 font-medium"> {Math.min(start + pageSize, sortedThreats.length)}</span> of{' '}
            <span className="text-mist-300 font-medium">{sortedThreats.length}</span>
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg bg-abyss-800/80 hover:bg-abyss-700/70 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-mist-200 border border-abyss-700/60 transition-all focus-ring"
            >
              Previous
            </button>
            <span className="text-xs text-mist-400 tabular-nums">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg bg-abyss-800/80 hover:bg-abyss-700/70 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium text-mist-200 border border-abyss-700/60 transition-all focus-ring"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ThreatTable
