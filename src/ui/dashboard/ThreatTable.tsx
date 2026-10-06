import React, { useState } from 'react'
import { UnifiedThreat, ThreatRiskLevel, ThreatStatus } from '../../models/unified-threat'

interface ThreatTableProps {
  threats: UnifiedThreat[]
  loading: boolean
  error: string | null
  onSelectThreat: (threat: UnifiedThreat) => void
  onStatusChange: (id: string, status: ThreatStatus) => void
  emptyTitle?: string
  emptyDescription?: string
}

const riskColors: Record<ThreatRiskLevel, string> = {
  critical: 'bg-red-900/30 text-red-400 border-red-800',
  high: 'bg-orange-900/30 text-orange-400 border-orange-800',
  medium: 'bg-yellow-900/30 text-yellow-400 border-yellow-800',
  low: 'bg-green-900/30 text-green-400 border-green-800',
}

const statusColors: Record<ThreatStatus, string> = {
  active: 'bg-red-900/30 text-red-400',
  under_review: 'bg-yellow-900/30 text-yellow-400',
  resolved: 'bg-green-900/30 text-green-400',
  dismissed: 'bg-slate-700 text-slate-300',
}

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
      <div className="bg-red-900/10 border border-red-800 rounded-lg p-6 text-center">
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="animate-pulse space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-slate-800 rounded" />
          ))}
        </div>
      </div>
    )
  }

  if (threats.length === 0) {
    return (
      <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
        <div className="text-center py-8">
          <p className="text-slate-400 text-sm">{emptyTitle}</p>
          <p className="text-slate-500 text-xs mt-1">{emptyDescription}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-800/50">
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider cursor-pointer hover:text-white" onClick={() => handleSort('candidate.name')}>
                Threat
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Source</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Platform / Store</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Brand</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider cursor-pointer hover:text-white" onClick={() => handleSort('risk_score')}>
                Risk
              </th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Confidence</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Classification</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Detected</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {paginatedThreats.map((threat) => (
              <tr
                key={threat.id}
                className="hover:bg-slate-800/30 transition-colors cursor-pointer"
                onClick={() => onSelectThreat(threat)}
              >
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-white">{threat.candidate.name}</span>
                    <span className="text-xs text-slate-500">{threat.id}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-300 capitalize">{threat.source_type === 'social' ? 'Social' : 'App Store'}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-300 capitalize">{threat.platform_or_store.replace('_', ' ')}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-300">{threat.brand_id}</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-white">{threat.risk_score}</span>
                    <span className={`px-2 py-0.5 rounded text-xs border ${riskColors[threat.risk_level]}`}>
                      {threat.risk_level}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-300 capitalize">{threat.confidence}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-300 capitalize">{threat.classification.replace('_', ' ')}</span>
                </td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${statusColors[threat.status]}`}>
                    {threat.status.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-slate-500">{new Date(threat.created_at).toLocaleDateString()}</span>
                </td>
                <td className="px-4 py-3">
                  <select
                    value={threat.status}
                    onClick={(e) => e.stopPropagation()}
                    onChange={(e) => {
                      e.stopPropagation()
                      onStatusChange(threat.id, e.target.value as ThreatStatus)
                    }}
                    className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="active">Active</option>
                    <option value="under_review">Investigating</option>
                    <option value="resolved">Resolved</option>
                    <option value="dismissed">Dismissed</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-800">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800 disabled:opacity-50 text-white text-xs rounded border border-slate-700 transition-colors"
          >
            Previous
          </button>
          <span className="text-xs text-slate-400">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 disabled:bg-slate-800 disabled:opacity-50 text-white text-xs rounded border border-slate-700 transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

export default ThreatTable
