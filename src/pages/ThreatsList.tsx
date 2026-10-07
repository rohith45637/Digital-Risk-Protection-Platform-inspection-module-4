import React, { useState, useMemo } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import ThreatFilters from '../ui/filters/ThreatFilters'
import ThreatTable from '../ui/dashboard/ThreatTable'
import ThreatDetails from '../ui/dashboard/ThreatDetails'
import { useThreatData } from '../ui/layout/ThreatProvider'
import { FilterState } from '../ui/filters/ThreatFilters'
import { UnifiedThreat, ThreatStatus } from '../models/unified-threat'

const ThreatsList = () => {
  const { threats, loading, error, updateStatus } = useThreatData()
  const [selectedThreat, setSelectedThreat] = useState<UnifiedThreat | null>(null)
  const [filters, setFilters] = useState<FilterState>({})
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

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

  return (
    <MainLayout>
      <div className="space-y-6">
        {statusMessage && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-sm text-emerald-300 animate-rise">
            {statusMessage}
          </div>
        )}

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
          emptyTitle="No threats match your filters"
          emptyDescription="No detected threats match the current filters. Try broadening your search or clearing filters."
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

export default ThreatsList
