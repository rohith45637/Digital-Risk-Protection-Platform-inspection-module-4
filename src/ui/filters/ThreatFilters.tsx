import React from 'react'
import { ThreatSourceType, ThreatRiskLevel, ThreatStatus, ThreatClassification } from '../../models/unified-threat'
import { IconSearch, IconFilter, IconX } from '../icons'

export interface FilterState {
  source_type?: ThreatSourceType
  risk_level?: ThreatRiskLevel
  status?: ThreatStatus
  classification?: ThreatClassification
  query?: string
}

interface ThreatFiltersProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  onSearch: (query: string) => void
}

const inputClass =
  'w-full bg-abyss-850/80 border border-abyss-700/70 rounded-xl px-3.5 py-2.5 text-sm text-mist-100 placeholder-mist-600 focus:outline-none focus:border-pulse-500/60 focus:ring-2 focus:ring-pulse-500/15 transition-all duration-200'

const ThreatFilters = ({ filters, onFilterChange, onSearch }: ThreatFiltersProps) => {
  const handleChange = (key: keyof FilterState, value: string | undefined) => {
    onFilterChange({ ...filters, [key]: value || undefined })
  }

  const hasActiveFilters = Boolean(
    filters.source_type || filters.risk_level || filters.status || filters.classification || filters.query,
  )

  const clearAll = () => {
    onFilterChange({})
    onSearch('')
  }

  return (
    <div className="card-surface p-4 sm:p-5 animate-rise">
      <div className="flex items-center gap-2 mb-4">
        <IconFilter className="w-4 h-4 text-pulse-400" />
        <h3 className="text-sm font-semibold text-mist-100">Filter Threats</h3>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="ml-auto flex items-center gap-1.5 text-xs font-medium text-mist-400 hover:text-pulse-300 transition-colors focus-ring rounded-md px-2 py-1"
          >
            <IconX className="w-3.5 h-3.5" />
            Clear all
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <div className="lg:col-span-2 relative">
          <IconSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-mist-500 pointer-events-none" />
          <input
            type="text"
            placeholder="Search threats, accounts, apps..."
            defaultValue={filters.query || ''}
            onBlur={(e) => onSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSearch((e.target as HTMLInputElement).value)
              }
            }}
            className={`${inputClass} pl-10`}
            aria-label="Search threats"
          />
        </div>
        <select
          value={filters.source_type || ''}
          onChange={(e) => handleChange('source_type', e.target.value as ThreatSourceType | undefined)}
          className={inputClass}
          aria-label="Filter by source"
        >
          <option value="">All sources</option>
          <option value="social">Social Media</option>
          <option value="app_store">App Stores</option>
        </select>
        <select
          value={filters.risk_level || ''}
          onChange={(e) => handleChange('risk_level', e.target.value as ThreatRiskLevel | undefined)}
          className={inputClass}
          aria-label="Filter by risk level"
        >
          <option value="">All risk levels</option>
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select
          value={filters.status || ''}
          onChange={(e) => handleChange('status', e.target.value as ThreatStatus | undefined)}
          className={inputClass}
          aria-label="Filter by status"
        >
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="under_review">Investigating</option>
          <option value="resolved">Resolved</option>
          <option value="dismissed">Dismissed</option>
        </select>
        <select
          value={filters.classification || ''}
          onChange={(e) => handleChange('classification', e.target.value as ThreatClassification | undefined)}
          className={inputClass}
          aria-label="Filter by classification"
        >
          <option value="">All types</option>
          <option value="impersonation">Impersonation</option>
          <option value="cybersquatting">Cybersquatting</option>
          <option value="phishing">Phishing</option>
          <option value="fraud">Fraud</option>
          <option value="malware">Malware</option>
          <option value="brand_infringement">Brand Infringement</option>
          <option value="privacy_violation">Privacy Violation</option>
          <option value="scam">Scam</option>
          <option value="monitoring">Monitoring</option>
        </select>
      </div>
    </div>
  )
}

export default ThreatFilters
