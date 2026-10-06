import React from 'react'
import { ThreatSourceType, ThreatRiskLevel, ThreatStatus, ThreatClassification } from '../../models/unified-threat'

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

const ThreatFilters = ({ filters, onFilterChange, onSearch }: ThreatFiltersProps) => {
  const handleChange = (key: keyof FilterState, value: string | undefined) => {
    onFilterChange({ ...filters, [key]: value || undefined })
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 mb-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Source</label>
          <select
            value={filters.source_type || ''}
            onChange={(e) => handleChange('source_type', e.target.value as ThreatSourceType | undefined)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="social">Social</option>
            <option value="app_store">App Store</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Risk</label>
          <select
            value={filters.risk_level || ''}
            onChange={(e) => handleChange('risk_level', e.target.value as ThreatRiskLevel | undefined)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Status</label>
          <select
            value={filters.status || ''}
            onChange={(e) => handleChange('status', e.target.value as ThreatStatus | undefined)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All</option>
            <option value="active">Active</option>
            <option value="under_review">Investigating</option>
            <option value="resolved">Resolved</option>
            <option value="dismissed">Dismissed</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Classification</label>
          <select
            value={filters.classification || ''}
            onChange={(e) => handleChange('classification', e.target.value as ThreatClassification | undefined)}
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All</option>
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

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1">Search</label>
          <input
            type="text"
            placeholder="Search threats..."
            defaultValue={filters.query || ''}
            onBlur={(e) => onSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSearch((e.target as HTMLInputElement).value)
              }
            }}
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>
    </div>
  )
}

export default ThreatFilters
