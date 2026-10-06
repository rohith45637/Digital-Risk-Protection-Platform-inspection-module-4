import React from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { useThreats } from '../hooks/useThreats'
import { UnifiedThreat, ThreatStatus, ThreatRiskLevel, ThreatSourceType } from '../models/unified-threat'

const Monitoring = () => {
  const { threats, loading, error, refresh } = useThreats()

  const totalThreats = threats.length
  const socialThreats = threats.filter(t => t.source_type === 'social')
  const appStoreThreats = threats.filter(t => t.source_type === 'app_store')

  const statusCounts = {
    active: threats.filter(t => t.status === 'active').length,
    under_review: threats.filter(t => t.status === 'under_review').length,
    resolved: threats.filter(t => t.status === 'resolved').length,
    dismissed: threats.filter(t => t.status === 'dismissed').length,
  }

  const riskCounts = {
    critical: threats.filter(t => t.risk_level === 'critical').length,
    high: threats.filter(t => t.risk_level === 'high').length,
    medium: threats.filter(t => t.risk_level === 'medium').length,
    low: threats.filter(t => t.risk_level === 'low').length,
  }

  const lastUpdated = threats.length > 0
    ? new Date(Math.max(...threats.map(t => new Date(t.updated_at).getTime()))).toLocaleString()
    : 'No data'

  const monitoringItems = [
    {
      label: 'Social Media Monitoring',
      threats: socialThreats,
      color: 'blue',
      description: 'Twitter, Instagram, Facebook, LinkedIn threats',
    },
    {
      label: 'App Store Monitoring',
      threats: appStoreThreats,
      color: 'purple',
      description: 'Google Play and Apple App Store threats',
    },
  ]

  const getStatusColor = (status: ThreatStatus) => {
    switch (status) {
      case 'active': return 'bg-red-900/30 text-red-400 border-red-800'
      case 'under_review': return 'bg-yellow-900/30 text-yellow-400 border-yellow-800'
      case 'resolved': return 'bg-green-900/30 text-green-400 border-green-800'
      case 'dismissed': return 'bg-slate-700 text-slate-300 border-slate-700'
      default: return 'bg-slate-700 text-slate-300 border-slate-700'
    }
  }

  const getRiskColor = (level: ThreatRiskLevel) => {
    switch (level) {
      case 'critical': return 'text-red-400'
      case 'high': return 'text-orange-400'
      case 'medium': return 'text-yellow-400'
      case 'low': return 'text-green-400'
      default: return 'text-slate-400'
    }
  }

  if (loading) {
    return (
      <MainLayout title="Monitoring" subtitle="Real-time Threat Monitoring Overview">
        <div className="flex items-center justify-center py-12">
          <div className="w-8 h-8 border-2 border-slate-700 border-t-blue-500 rounded-full animate-spin mr-3" />
          <p className="text-sm text-slate-400">Loading monitoring data...</p>
        </div>
      </MainLayout>
    )
  }

  if (error) {
    return (
      <MainLayout title="Monitoring" subtitle="Real-time Threat Monitoring Overview">
        <div className="bg-red-900/10 border border-red-800 rounded-lg p-6 text-center">
          <p className="text-red-400 text-sm">{error}</p>
          <button
            onClick={refresh}
            className="mt-4 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-md border border-slate-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout title="Monitoring" subtitle="Real-time Threat Monitoring Overview">
      <div className="space-y-6">
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-300">Monitoring Status</h3>
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-green-400">Active</span>
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Total Threats</p>
              <p className="text-xl font-bold text-white mt-1">{totalThreats}</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Active</p>
              <p className="text-xl font-bold text-red-400 mt-1">{statusCounts.active}</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Under Review</p>
              <p className="text-xl font-bold text-yellow-400 mt-1">{statusCounts.under_review}</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Resolved</p>
              <p className="text-xl font-bold text-green-400 mt-1">{statusCounts.resolved}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {monitoringItems.map((item) => (
            <div key={item.label} className="bg-slate-900 border border-slate-800 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-medium text-white">{item.label}</h3>
                  <p className="text-xs text-slate-400 mt-1">{item.description}</p>
                </div>
                <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                  {item.threats.length} threats
                </span>
              </div>
              <div className="space-y-3">
                {item.threats.length === 0 ? (
                  <p className="text-xs text-slate-500">No threats detected in this source.</p>
                ) : (
                  item.threats.slice(0, 5).map((threat: UnifiedThreat) => (
                    <div key={threat.id} className="flex items-center justify-between bg-slate-800/30 border border-slate-700/50 rounded p-3">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-white truncate">{threat.candidate.name}</p>
                        <p className="text-xs text-slate-400 capitalize">{threat.platform_or_store.replace('_', ' ')}</p>
                      </div>
                      <div className="flex items-center gap-2 ml-3">
                        <span className={`text-xs font-medium ${getRiskColor(threat.risk_level)}`}>
                          {threat.risk_score}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-xs border ${getStatusColor(threat.status)}`}>
                          {threat.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-sm font-medium text-slate-300 mb-4">Threat Monitoring Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Critical</p>
              <p className="text-lg font-bold text-red-400 mt-1">{riskCounts.critical}</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">High</p>
              <p className="text-lg font-bold text-orange-400 mt-1">{riskCounts.high}</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Medium</p>
              <p className="text-lg font-bold text-yellow-400 mt-1">{riskCounts.medium}</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-3">
              <p className="text-xs text-slate-400">Low</p>
              <p className="text-lg font-bold text-green-400 mt-1">{riskCounts.low}</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-sm font-medium text-slate-300 mb-2">Last Data Update</h3>
          <p className="text-xs text-slate-400">{lastUpdated}</p>
          <button
            onClick={refresh}
            className="mt-3 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-md border border-slate-700 transition-colors"
          >
            Refresh Monitoring Data
          </button>
        </div>
      </div>
    </MainLayout>
  )
}

export default Monitoring
