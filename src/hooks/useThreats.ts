import { useState, useEffect, useCallback } from 'react'
import { UnifiedThreat, ThreatStatus, ThreatRiskLevel, ThreatSourceType } from '../models/unified-threat'
import { threatRepository } from '../core/repository'
import { integrationService, SourceHealth } from '../services/integration.service'
import { BACKEND_CONFIG } from '../services/backend.config'

export interface FilterState {
  source_type?: ThreatSourceType
  risk_level?: ThreatRiskLevel
  status?: ThreatStatus
  query?: string
}

export const useThreats = () => {
  const [threats, setThreats] = useState<UnifiedThreat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sourceHealth, setSourceHealth] = useState<SourceHealth[]>([])
  const [lastSync, setLastSync] = useState<Date | null>(null)

  const loadThreats = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await integrationService.syncAll()
      setSourceHealth([
        { name: 'Brand Protection', available: result.brandAvailable, url: BACKEND_CONFIG.api },
        { name: 'Social Monitoring', available: result.socialAvailable, url: BACKEND_CONFIG.api },
        { name: 'App Protection', available: result.appStoreAvailable, url: BACKEND_CONFIG.api },
      ])
      const data = await threatRepository.getAll()
      setThreats(data)
      setLastSync(new Date())
      if (result.errors.length > 0) {
        console.warn('Sync errors:', result.errors)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load threats')
      const data = await threatRepository.getAll()
      setThreats(data)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadThreats()
  }, [loadThreats])

  const updateStatus = useCallback(async (id: string, status: ThreatStatus) => {
    try {
      setError(null)
      const updated = await threatRepository.updateStatus(id, status)
      setThreats(prev => prev.map(t => t.id === id ? updated : t))
      return updated
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update status'
      setError(message)
      throw new Error(message)
    }
  }, [])

  const filteredThreats = useCallback((filters: FilterState): UnifiedThreat[] => {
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
  }, [threats])

  return {
    threats,
    loading,
    error,
    refresh: loadThreats,
    updateStatus,
    filteredThreats,
    sourceHealth,
    lastSync,
  }
}
