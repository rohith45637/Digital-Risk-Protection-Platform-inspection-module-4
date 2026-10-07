import React, { useState, useEffect } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { appStoreService } from '../services/appstore.service'
import { BACKEND_CONFIG } from '../services/backend.config'
import { M3ScanJobResponse } from '../services/appstore.service'
import { IconApps, IconBadgeCheck, IconAlert, IconScan, IconRefresh, IconStar, IconExternalLink, IconCheckCircle } from '../ui/icons'

const Apps = () => {
  const [apps, setApps] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [scanning, setScanning] = useState(false)
  const [scanResult, setScanResult] = useState<M3ScanJobResponse | null>(null)

  const load = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await appStoreService.getApps(BACKEND_CONFIG.demoBrandIdNumeric, 100)
      setApps(data.apps || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load apps')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const runScan = async () => {
    setScanning(true)
    setScanResult(null)
    try {
      const result = await appStoreService.runScan(BACKEND_CONFIG.demoBrandIdNumeric, 'DEMO')
      setScanResult(result)
      await load()
    } catch (err) {
      setScanResult(null)
      setError(err instanceof Error ? err.message : 'App scan failed')
    } finally {
      setScanning(false)
    }
  }

  const officialCount = apps.filter(a => a.is_official).length
  const candidateCount = apps.filter(a => !a.is_official).length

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

  if (error && apps.length === 0) {
    return (
      <MainLayout>
        <div className="card-surface p-10 text-center animate-rise" role="alert">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center mb-5">
            <IconAlert className="w-7 h-7 text-red-300" />
          </div>
          <h3 className="text-base font-semibold text-mist-100">App Protection unavailable</h3>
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
              <IconApps className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                App <span className="text-gradient">Protection</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Detect suspicious and impersonating applications that may target your brand.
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

        {scanResult && (
          <div className="card-surface p-5 animate-rise">
            <div className="flex items-center gap-2.5 mb-4">
              <IconScan className="w-4.5 h-4.5 text-pulse-300" />
              <h3 className="text-sm font-semibold text-mist-100">Scan Result</h3>
              <span
                className={`ml-2 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                  scanResult.status === 'COMPLETED'
                    ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25'
                    : 'bg-amber-500/10 text-amber-300 border border-amber-500/25'
                }`}
              >
                {scanResult.status}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Candidates Found', value: scanResult.total_candidates },
                { label: 'Processed', value: scanResult.processed_candidates },
                { label: 'Threats Found', value: scanResult.threats_found },
                { label: 'Official Apps', value: scanResult.official_apps_found },
              ].map((stat) => (
                <div key={stat.label} className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-xl font-bold text-mist-100 tabular-nums">{stat.value}</p>
                  <p className="text-[11px] text-mist-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
            {scanResult.error_message && (
              <p className="text-xs text-amber-300 mt-3">{scanResult.error_message}</p>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: IconApps, label: 'Apps Monitored', value: apps.length, note: 'Across all stores' },
            { icon: IconBadgeCheck, label: 'Official Apps', value: officialCount, note: 'Verified publishers' },
            { icon: IconAlert, label: 'Candidate Apps', value: candidateCount, note: 'Under evaluation' },
            { icon: IconScan, label: 'Last Scan', value: scanResult ? 'Just now' : '—', note: scanResult ? scanResult.status : 'No scan run yet' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card-surface card-surface-hover p-4 sm:p-5 animate-rise" style={{ animationDelay: `${index * 60}ms` }}>
                <Icon className="w-5 h-5 text-royal-300" />
                <p className="text-2xl font-bold text-mist-100 mt-3 tabular-nums">{stat.value}</p>
                <p className="text-[13px] font-medium text-mist-200 mt-0.5">{stat.label}</p>
                <p className="text-[11.5px] text-mist-500 mt-0.5">{stat.note}</p>
              </div>
            )
          })}
        </div>

        <div className="card-surface overflow-hidden animate-rise">
          <div className="flex items-center justify-between px-5 py-4 border-b border-abyss-700/50">
            <h3 className="text-sm font-semibold text-mist-100">
              Monitored Applications
              <span className="ml-2 text-xs font-medium text-mist-500">{apps.length} total</span>
            </h3>
          </div>
          {apps.length === 0 ? (
            <div className="p-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-5">
                <IconCheckCircle className="w-7 h-7 text-emerald-300" />
              </div>
              <p className="text-sm font-semibold text-mist-100">No apps monitored yet</p>
              <p className="text-xs text-mist-500 mt-1.5 max-w-sm mx-auto leading-relaxed">
                Run an app scan to discover applications across monitored app stores.
              </p>
              <button
                onClick={runScan}
                disabled={scanning}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pulse-500 to-royal-500 hover:from-pulse-400 hover:to-royal-400 disabled:opacity-60 text-sm font-semibold text-abyss-950 transition-all focus-ring shadow-lg shadow-pulse-500/20"
              >
                <IconScan className="w-4 h-4" />
                Run App Scan
              </button>
            </div>
          ) : (
            <div className="divide-y divide-abyss-700/40">
              {apps.map((app) => (
                <div key={app.id} className="flex items-center gap-4 px-5 py-4 hover:bg-abyss-800/40 transition-colors">
                  <div className="w-11 h-11 rounded-xl bg-abyss-800/80 border border-abyss-700/60 flex items-center justify-center shrink-0 overflow-hidden">
                    {app.app_icon_url ? (
                      <img src={app.app_icon_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <IconApps className="w-5 h-5 text-royal-300" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-semibold text-mist-100 truncate">{app.name || 'Unnamed App'}</p>
                      {app.is_official && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                          <IconBadgeCheck className="w-3 h-3" />
                          Official
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-mist-500 mt-0.5 truncate font-mono">
                      {app.package_id || app.bundle_id || 'No package ID'}
                    </p>
                    <p className="text-[11px] text-mist-500 mt-0.5 capitalize">
                      {app.platform} · {app.store}
                      {app.developer_name ? ` · ${app.developer_name}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {app.rating != null && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-300 tabular-nums">
                        <IconStar className="w-3.5 h-3.5" />
                        {app.rating}
                      </span>
                    )}
                    {app.app_url && (
                      <a
                        href={app.app_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg text-mist-500 hover:text-pulse-300 hover:bg-abyss-700/60 transition-colors focus-ring"
                        aria-label={`Open ${app.name} in store`}
                      >
                        <IconExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default Apps
