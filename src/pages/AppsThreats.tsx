import React, { useState, useEffect } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { appStoreService } from '../services/appstore.service'
import { BACKEND_CONFIG } from '../services/backend.config'
import { UnifiedThreat, ThreatRiskLevel, ThreatStatus } from '../models/unified-threat'
import {
  IconAppThreats,
  IconAlert,
  IconTrendUp,
  IconCircleDot,
  IconTarget,
  IconScan,
  IconRefresh,
  IconCheckCircle,
  IconExternalLink,
} from '../ui/icons'

const riskMeta: Record<ThreatRiskLevel, { label: string; pill: string; text: string; icon: (p: { className?: string }) => React.ReactNode }> = {
  critical: { label: 'Critical', pill: 'bg-red-500/15 text-red-300 border-red-500/30', text: 'text-red-300', icon: IconAlert },
  high: { label: 'High', pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30', text: 'text-orange-300', icon: IconTrendUp },
  medium: { label: 'Medium', pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30', text: 'text-amber-300', icon: IconCircleDot },
  low: { label: 'Low', pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', text: 'text-emerald-300', icon: IconTarget },
}

const AppsThreats = () => {
  const [threats, setThreats] = useState<UnifiedThreat[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [scanning, setScanning] = useState(false)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await appStoreService.getThreats(BACKEND_CONFIG.demoBrandIdNumeric, 100)
      const raw = (data.threats || []) as any[]
      const normalized = raw.map(t => ({
        id: String(t.id),
        brand_id: String(t.brand_id),
        source_type: 'app_store' as const,
        platform_or_store: t.store || t.candidate?.platform || 'unknown',
        candidate: {
          id: String(t.candidate?.id ?? t.candidate?.package_id ?? ''),
          name: t.candidate?.app_name || 'Unknown App',
          app_id: t.candidate?.package_id || t.candidate?.id || '',
          publisher: t.candidate?.developer_name || 'Unknown',
          rating: t.candidate?.rating ?? 0,
          downloads: t.candidate?.download_count,
          store_url: t.candidate?.app_url || '',
        },
        signals: [],
        lookalike: !!(t.lookalike && t.lookalike.detected),
        official_match: !!(t.official_match && (t.official_match.id || t.official_match.name)),
        risk_score: t.risk_score ?? 0,
        risk_level: (t.risk_level || 'medium').toLowerCase() as ThreatRiskLevel,
        confidence: (t.confidence >= 0.75 ? 'high' : t.confidence >= 0.5 ? 'medium' : 'low') as any,
        classification: (t.classification || 'monitoring').toLowerCase() as any,
        reasons: t.reasons || [],
        source: 'algorithm' as const,
        status: (t.status || 'new').toLowerCase() as ThreatStatus,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        notes: [],
      }))
      setThreats(normalized)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load app threats')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const runScan = async () => {
    setScanning(true)
    try {
      await appStoreService.runScan(BACKEND_CONFIG.demoBrandIdNumeric, 'DEMO')
      await load()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'App scan failed')
    } finally {
      setScanning(false)
    }
  }

  const criticalCount = threats.filter(t => t.risk_level === 'critical').length
  const highCount = threats.filter(t => t.risk_level === 'high').length

  if (loading) {
    return (
      <MainLayout>
        <div className="card-surface p-6 animate-rise">
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="skeleton h-20 rounded-xl" />
            ))}
          </div>
        </div>
      </MainLayout>
    )
  }

  if (error && threats.length === 0) {
    return (
      <MainLayout>
        <div className="card-surface p-10 text-center animate-rise" role="alert">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-5">
            <IconAlert className="w-7 h-7 text-red-300" />
          </div>
          <h3 className="text-base font-semibold text-mist-100">App threats unavailable</h3>
          <p className="text-sm text-mist-400 mt-2 max-w-md mx-auto leading-relaxed">
            {error}. Check that your app protection source is running, then try again.
          </p>
          <button
            onClick={load}
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-pulse-500/15 hover:bg-pulse-500/25 text-sm font-semibold text-pulse-300 border border-pulse-500/30 transition-all focus-ring"
          >
            <IconRefresh className="w-4 h-4" />
            Retry
          </button>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface relative overflow-hidden p-6 sm:p-7 animate-rise">
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-royal-500/10 blur-[80px]" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-500 to-royal-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconAppThreats className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                App <span className="text-gradient">Threats</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Suspicious and impersonating app detections from monitored app stores.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={load}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-abyss-800 hover:bg-abyss-700/70 text-sm font-medium text-mist-200 border border-abyss-700/70 transition-all focus-ring"
              >
                <IconRefresh className="w-4 h-4" />
                Refresh
              </button>
              <button
                onClick={runScan}
                disabled={scanning}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pulse-500 to-royal-500 hover:from-pulse-400 hover:to-royal-400 disabled:opacity-60 text-sm font-semibold text-abyss-950 transition-all focus-ring shadow-lg shadow-pulse-500/20"
              >
                <IconScan className={`w-4 h-4 ${scanning ? 'animate-spin' : ''}`} />
                {scanning ? 'Scanning...' : 'Run App Scan'}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { label: 'App Threats', value: threats.length, cls: 'text-mist-100' },
            { label: 'Critical', value: criticalCount, cls: criticalCount > 0 ? 'text-red-300' : 'text-mist-100' },
            { label: 'High Risk', value: highCount, cls: highCount > 0 ? 'text-orange-300' : 'text-mist-100' },
            { label: 'Lookalike Patterns', value: threats.filter(t => t.lookalike).length, cls: 'text-royal-300' },
          ].map((stat, index) => (
            <div key={stat.label} className="card-surface card-surface-hover p-4 sm:p-5 animate-rise" style={{ animationDelay: `${index * 60}ms` }}>
              <p className={`text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${stat.cls}`}>{stat.value}</p>
              <p className="text-[13px] font-medium text-mist-200 mt-1.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {threats.length === 0 ? (
          <div className="card-surface p-10 text-center animate-rise">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-5">
              <IconCheckCircle className="w-7 h-7 text-emerald-300" />
            </div>
            <h3 className="text-base font-semibold text-mist-100">No App Threats Detected</h3>
            <p className="text-sm text-mist-400 mt-2 max-w-md mx-auto leading-relaxed">
              Your monitored app sources currently show no detected threats.
            </p>
            <button
              onClick={runScan}
              disabled={scanning}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pulse-500 to-royal-500 hover:from-pulse-400 hover:to-royal-400 disabled:opacity-60 text-sm font-semibold text-abyss-950 transition-all focus-ring shadow-lg shadow-pulse-500/20"
            >
              <IconScan className="w-4 h-4" />
              Run App Scan
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {threats.map((threat) => {
              const meta = riskMeta[threat.risk_level]
              const RiskIcon = meta.icon
              return (
                <div
                  key={threat.id}
                  className="card-surface card-surface-hover p-5 animate-rise"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${meta.pill}`}>
                      <RiskIcon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-mist-100">{threat.candidate.name}</p>
                        <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold border ${meta.pill}`}>
                          {meta.label}
                        </span>
                        <span className="text-xs text-mist-500 capitalize">
                          {threat.classification.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-mist-500 mt-1 font-mono truncate">
                        {threat.platform_or_store.replace('_', ' ')} · {threat.candidate.app_id || 'No ID'}
                        {threat.candidate.publisher ? ` · ${threat.candidate.publisher}` : ''}
                      </p>
                      {threat.reasons.length > 0 && (
                        <p className="text-xs text-mist-400 mt-1.5 leading-relaxed">
                          {threat.reasons[0]}
                          {threat.reasons.length > 1 && (
                            <span className="text-mist-500"> (+{threat.reasons.length - 1} more)</span>
                          )}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <div className="text-right">
                        <p className={`text-xl font-bold tabular-nums ${meta.text}`}>{threat.risk_score}</p>
                        <p className="text-[10px] text-mist-500 uppercase tracking-wider">risk score</p>
                      </div>
                      {threat.candidate.store_url && (
                        <a
                          href={threat.candidate.store_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg text-mist-500 hover:text-pulse-300 hover:bg-abyss-700/60 transition-colors focus-ring"
                          aria-label={`Open ${threat.candidate.name} in store`}
                        >
                          <IconExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </MainLayout>
  )
}

export default AppsThreats
