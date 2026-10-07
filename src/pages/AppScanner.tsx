import React, { useState } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { scannerService, AppScanResponse } from '../services/scanner.service'
import {
  IconApps,
  IconScan,
  IconAlert,
  IconCheckCircle,
  IconInfo,
  IconExternalLink,
  IconChevronDown,
  IconShield,
  IconStar,
} from '../ui/icons'

const riskConfig = {
  low: { label: 'Low Risk', color: 'text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-500/25', bar: 'bg-emerald-400', badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25' },
  medium: { label: 'Suspicious', color: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/25', bar: 'bg-amber-400', badge: 'bg-amber-500/10 text-amber-300 border-amber-500/25' },
  high: { label: 'High Risk', color: 'text-orange-300', bg: 'bg-orange-500/10', border: 'border-orange-500/25', bar: 'bg-orange-400', badge: 'bg-orange-500/10 text-orange-300 border-orange-500/25' },
  critical: { label: 'Critical', color: 'text-red-300', bg: 'bg-red-500/10', border: 'border-red-500/25', bar: 'bg-red-400', badge: 'bg-red-500/10 text-red-300 border-red-500/25' },
}

const classificationLabels: Record<string, string> = {
  official: 'Official Application',
  likely_legitimate: 'Likely Legitimate',
  suspicious: 'Suspicious',
  potential_impersonation: 'Potential Brand Impersonation',
}

const AppScanner = () => {
  const [identifier, setIdentifier] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<AppScanResponse | null>(null)
  const [showTechnical, setShowTechnical] = useState(false)

  const handleScan = async () => {
    if (!identifier.trim()) {
      setError('Please enter an application identifier')
      return
    }
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const res = await scannerService.analyzeApp({ identifier: identifier.trim() })
      setResult(res)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Scan failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      handleScan()
    }
  }

  const risk = result ? riskConfig[result.risk_level] || riskConfig.medium : null
  const scoreColor = result ? (result.risk_score >= 80 ? 'text-red-400' : result.risk_score >= 60 ? 'text-orange-400' : result.risk_score >= 40 ? 'text-amber-400' : 'text-emerald-400') : ''

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface relative overflow-hidden p-6 sm:p-7 animate-rise">
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-royal-500/10 blur-[80px]" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-royal-500 to-pulse-500 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconApps className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                App <span className="text-gradient">Scanner</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Analyze an application to determine if it is legitimate, suspicious, or potentially impersonating a protected brand.
              </p>
            </div>
          </div>
        </div>

        <div className="card-surface p-6 sm:p-7 animate-rise" style={{ animationDelay: '40ms' }}>
          <label className="block text-sm font-semibold text-mist-200 mb-2">Application Identifier</label>
          <p className="text-xs text-mist-500 mb-3">Enter package name, bundle ID, store URL, or application name.</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <IconApps className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-mist-500" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => { setIdentifier(e.target.value); setError(null) }}
                onKeyDown={handleKeyDown}
                placeholder="com.example.app"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-abyss-850 border border-abyss-700/60 text-mist-100 placeholder:text-mist-600 focus:outline-none focus:border-pulse-500/60 focus:ring-2 focus:ring-pulse-500/20 transition-all"
                disabled={loading}
              />
            </div>
            <button
              onClick={handleScan}
              disabled={loading || !identifier.trim()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-royal-500 to-pulse-500 hover:from-royal-400 hover:to-pulse-400 disabled:opacity-60 text-sm font-semibold text-abyss-950 transition-all focus-ring shadow-lg shadow-royal-500/20 shrink-0"
            >
              <IconScan className={`w-4.5 h-4.5 ${loading ? 'animate-spin' : ''}`} />
              {loading ? 'Scanning...' : 'Scan App'}
            </button>
          </div>
          {error && (
            <div className="mt-3 flex items-center gap-2 text-sm text-red-300">
              <IconAlert className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {result && (
          <>
            <div className="card-surface p-6 sm:p-7 animate-rise" style={{ animationDelay: '80ms' }}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl ${risk?.bg} ${risk?.border} border flex items-center justify-center shrink-0`}>
                  {result.risk_level === 'low' ? <IconCheckCircle className={`w-5.5 h-5.5 ${risk?.color}`} /> : <IconAlert className={`w-5.5 h-5.5 ${risk?.color}`} />}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-mist-100">Application Risk Analysis</h3>
                  <p className="text-xs text-mist-500 mt-0.5">{result.identifier}</p>
                </div>
                <span className={`ml-auto px-3 py-1 rounded-lg text-xs font-semibold border ${risk?.badge}`}>
                  {risk?.label}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-[11px] text-mist-500 mb-1">Risk Score</p>
                  <p className={`text-2xl font-bold tabular-nums ${scoreColor}`}>{result.risk_score}<span className="text-sm text-mist-500">/100</span></p>
                </div>
                <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-[11px] text-mist-500 mb-1">Classification</p>
                  <p className="text-sm font-semibold text-mist-100 mt-1">{classificationLabels[result.classification] || result.classification}</p>
                </div>
                <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-[11px] text-mist-500 mb-1">Confidence</p>
                  <p className="text-sm font-semibold text-mist-100 mt-1 capitalize">{result.confidence}</p>
                </div>
                <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-[11px] text-mist-500 mb-1">Official Match</p>
                  <p className={`text-sm font-semibold mt-1 ${result.official_match ? 'text-emerald-300' : 'text-red-300'}`}>{result.official_match ? 'Yes' : 'No'}</p>
                </div>
              </div>

              {result.official_app && (
                <div className="mb-6 rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-4">
                  <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider mb-3">Official Application Comparison</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-[11px] text-mist-500 mb-1">Official App</p>
                      <p className="text-sm font-semibold text-mist-100">{result.official_app.name || result.app_name}</p>
                      <p className="text-xs text-mist-400 font-mono mt-0.5">{result.package_id || result.identifier}</p>
                      {result.publisher && <p className="text-xs text-mist-400 mt-1">{result.publisher}</p>}
                    </div>
                    <div>
                      <p className="text-[11px] text-mist-500 mb-1">Candidate</p>
                      <p className="text-sm font-semibold text-mist-100">{result.identifier}</p>
                      <p className="text-xs text-mist-400 mt-1">Status: <span className={result.official_match ? 'text-emerald-300' : 'text-red-300'}>{result.official_match ? 'Official' : 'No match'}</span></p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-mist-200 mb-3 flex items-center gap-2">
                  <IconShield className="w-4 h-4 text-pulse-300" />
                  Why was this app flagged?
                </h4>
                {result.reasons.length === 0 ? (
                  <p className="text-sm text-mist-400">No specific flags detected.</p>
                ) : (
                  <ul className="space-y-2">
                    {result.reasons.map((reason, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-mist-300">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${result.risk_level === 'low' ? 'bg-emerald-400' : result.risk_level === 'medium' ? 'bg-amber-400' : 'bg-red-400'}`} />
                        {reason}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className={`rounded-xl ${risk?.bg} border ${risk?.border} p-4 flex items-start gap-3`}>
                <IconInfo className={`w-5 h-5 shrink-0 mt-0.5 ${risk?.color}`} />
                <div>
                  <p className="text-sm font-semibold text-mist-100">Recommended Action</p>
                  <p className="text-sm text-mist-300 mt-1 leading-relaxed">{result.recommended_action}</p>
                </div>
              </div>
            </div>

            <div className="card-surface animate-rise" style={{ animationDelay: '120ms' }}>
              <button
                onClick={() => setShowTechnical(!showTechnical)}
                className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-mist-200 hover:text-mist-100 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <IconInfo className="w-4 h-4 text-pulse-300" />
                  Technical Details
                </span>
                <IconChevronDown className={`w-4 h-4 text-mist-500 transition-transform ${showTechnical ? 'rotate-180' : ''}`} />
              </button>
              {showTechnical && (
                <div className="px-5 pb-5">
                  <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl p-4 overflow-x-auto">
                    <pre className="text-xs text-mist-300 font-mono leading-relaxed whitespace-pre-wrap">
                      {JSON.stringify(result.technical_details, null, 2)}
                    </pre>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs text-mist-500 mb-2">Detection Signals</p>
                    <div className="space-y-2">
                      {result.signals.map((signal, i) => (
                        <div key={i} className="flex items-center justify-between bg-abyss-850/70 border border-abyss-700/50 rounded-lg px-3 py-2">
                          <span className="text-xs text-mist-300">{signal.description}</span>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${signal.severity === 'high' ? 'bg-red-500/10 text-red-300 border-red-500/25' : signal.severity === 'medium' ? 'bg-amber-500/10 text-amber-300 border-amber-500/25' : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'}`}>
                            {signal.severity}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </MainLayout>
  )
}

export default AppScanner
