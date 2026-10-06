import React, { useState, useMemo } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import RiskSummaryCards from '../ui/dashboard/RiskSummaryCards'
import RiskCharts from '../ui/dashboard/RiskCharts'
import ThreatFilters from '../ui/filters/ThreatFilters'
import ThreatTable from '../ui/dashboard/ThreatTable'
import ThreatDetails from '../ui/dashboard/ThreatDetails'
import { useThreats, FilterState } from '../hooks/useThreats'
import { UnifiedThreat, ThreatStatus } from '../models/unified-threat'

const Dashboard = () => {
  const { threats, loading, error, refresh, updateStatus } = useThreats()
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
          t.platform_or_store.toLowerCase().includes(query)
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
    <MainLayout title="Dashboard" subtitle="Unified Risk Intelligence Overview">
      <div className="space-y-6">
        {statusMessage && (
          <div className="bg-green-900/20 border border-green-800 rounded-lg p-3 text-sm text-green-400">
            {statusMessage}
          </div>
        )}

        <RiskSummaryCards threats={filteredThreats} />

        <RiskCharts threats={filteredThreats} />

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
