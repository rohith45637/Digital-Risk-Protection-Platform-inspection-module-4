import React, { useState } from 'react'
import { UnifiedThreat, ThreatStatus } from '../../models/unified-threat'
import {
  IconX,
  IconAlert,
  IconTrendUp,
  IconCircleDot,
  IconTarget,
  IconBadgeCheck,
  IconClock,
  IconFingerprint,
  IconChevronDown,
  IconInfo,
  IconCheckCircle,
} from '../icons'

interface ThreatDetailsProps {
  threat: UnifiedThreat
  onClose: () => void
  onStatusChange: (id: string, status: ThreatStatus) => void
}

const riskMeta = {
  critical: { pill: 'bg-red-500/15 text-red-300 border-red-500/30', icon: IconAlert, label: 'Critical', action: 'Investigate immediately. This threat poses the highest risk to your brand and should be escalated for takedown or remediation.' },
  high: { pill: 'bg-orange-500/15 text-orange-300 border-orange-500/30', icon: IconTrendUp, label: 'High', action: 'Review promptly. Confirm whether this is a genuine impersonation and begin remediation if confirmed.' },
  medium: { pill: 'bg-amber-500/15 text-amber-300 border-amber-500/30', icon: IconCircleDot, label: 'Medium', action: 'Monitor and review during your next routine check. Verify the candidate against your official assets.' },
  low: { pill: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', icon: IconTarget, label: 'Low', action: 'Low priority. Keep under routine monitoring; no immediate action required.' },
} as const

const severityStyles = {
  high: 'bg-red-500/10 text-red-300 border-red-500/25',
  medium: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  low: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
} as const

const ThreatDetails = ({ threat, onClose, onStatusChange }: ThreatDetailsProps) => {
  const [techOpen, setTechOpen] = useState(false)
  const risk = riskMeta[threat.risk_level]
  const RiskIcon = risk.icon

  const handleBackdrop = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
  }

  const detailRow = (label: string, value: React.ReactNode) => (
    <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
      <p className="text-[11px] font-medium text-mist-500 uppercase tracking-wider mb-1">{label}</p>
      <div className="text-sm text-mist-100 font-medium">{value}</div>
    </div>
  )

  return (
    <div
      className="fixed inset-0 bg-abyss-950/75 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={handleBackdrop}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-label={`Threat details for ${threat.candidate.name}`}
    >
      <div className="bg-abyss-900 border border-abyss-700/70 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl shadow-black/60 animate-rise">
        <div className="flex items-start justify-between p-6 border-b border-abyss-700/60 sticky top-0 bg-abyss-900/95 backdrop-blur rounded-t-2xl z-10">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${risk.pill}`}>
              <RiskIcon className="w-5.5 h-5.5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-bold text-mist-100 tracking-tight truncate">{threat.candidate.name}</h3>
              <p className="text-xs text-mist-500 mt-0.5">
                {threat.source_type === 'social' ? 'Social Media' : 'App Store'} · {threat.platform_or_store.replace('_', ' ')}
              </p>
            </div>
            <span className={`hidden sm:inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border ${risk.pill}`}>
              {risk.label} Risk
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-mist-500 hover:text-mist-100 hover:bg-abyss-800 transition-colors focus-ring"
            aria-label="Close details"
          >
            <IconX className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {detailRow('Affected Brand', threat.brand_id)}
            {detailRow('Source', threat.source_type === 'social' ? 'Social Media' : 'App Store')}
            {detailRow('Platform / Store', <span className="capitalize">{threat.platform_or_store.replace('_', ' ')}</span>)}
            {detailRow(
              'Risk Score',
              <span className="flex items-center gap-2">
                <span className="text-lg font-bold text-mist-100 tabular-nums">{threat.risk_score}</span>
                <span className="text-xs text-mist-500">/ 100</span>
              </span>,
            )}
            {detailRow('Confidence', <span className="capitalize">{threat.confidence} confidence</span>)}
            {detailRow('Classification', <span className="capitalize">{threat.classification.replace('_', ' ')}</span>)}
          </div>

          <div className="bg-gradient-to-r from-pulse-500/[0.08] to-royal-500/[0.08] border border-pulse-500/20 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <IconInfo className="w-5 h-5 text-pulse-300 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-mist-100">Recommended Action</p>
                <p className="text-[13px] text-mist-300 mt-1 leading-relaxed">{risk.action}</p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-mist-400 uppercase tracking-wider mb-3">Why it was flagged</p>
            {threat.reasons.length > 0 ? (
              <ul className="space-y-2">
                {threat.reasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-sm text-mist-200">
                    <IconCheckCircle className="w-4 h-4 text-pulse-400 shrink-0 mt-0.5" />
                    {reason}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mist-500">No specific detection reasons were recorded for this threat.</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <IconBadgeCheck className="w-4 h-4 text-emerald-300" />
                <p className="text-xs font-semibold text-mist-300">Official Asset Match</p>
              </div>
              <p className={`text-sm font-semibold ${threat.official_match ? 'text-emerald-300' : 'text-mist-400'}`}>
                {threat.official_match ? 'Matches a verified official asset' : 'No match with official assets'}
              </p>
            </div>
            <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3.5">
              <div className="flex items-center gap-2 mb-1.5">
                <IconFingerprint className="w-4 h-4 text-royal-300" />
                <p className="text-xs font-semibold text-mist-300">Lookalike Pattern</p>
              </div>
              <p className={`text-sm font-semibold ${threat.lookalike ? 'text-amber-300' : 'text-mist-400'}`}>
                {threat.lookalike ? 'Lookalike pattern detected' : 'No lookalike pattern detected'}
              </p>
            </div>
          </div>

          {threat.signals.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-mist-400 uppercase tracking-wider mb-3">
                Detection Signals ({threat.signals.length})
              </p>
              <div className="space-y-2.5">
                {threat.signals.map((signal, index) => (
                  <div key={index} className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-mist-200 capitalize">{signal.type.replace(/_/g, ' ')}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border capitalize ${severityStyles[signal.severity]}`}>
                        {signal.severity}
                      </span>
                    </div>
                    <p className="text-xs text-mist-400 mt-1.5 leading-relaxed">{signal.description}</p>
                    <div className="flex items-center gap-3 mt-2.5">
                      <div className="flex-1 h-1.5 bg-abyss-800 rounded-full overflow-hidden">
                        <div
                          className={`h-1.5 rounded-full ${
                            signal.severity === 'high'
                              ? 'bg-gradient-to-r from-red-500 to-rose-400'
                              : signal.severity === 'medium'
                                ? 'bg-gradient-to-r from-amber-400 to-yellow-300'
                                : 'bg-gradient-to-r from-emerald-500 to-teal-400'
                          }`}
                          style={{ width: `${Math.min(100, signal.score)}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-mist-500 tabular-nums w-14 text-right">{signal.score}/100</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <label className="text-xs font-semibold text-mist-400 uppercase tracking-wider block mb-2">Status</label>
              <select
                value={threat.status}
                onChange={(e) => onStatusChange(threat.id, e.target.value as ThreatStatus)}
                className="bg-abyss-850 border border-abyss-700/70 rounded-xl px-3.5 py-2.5 text-sm text-mist-100 focus:outline-none focus:border-pulse-500/60 focus:ring-2 focus:ring-pulse-500/15 transition-all cursor-pointer"
              >
                <option value="active">Active</option>
                <option value="under_review">Investigating</option>
                <option value="resolved">Resolved</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>
            <div className="flex items-center gap-2 text-xs text-mist-500">
              <IconClock className="w-4 h-4" />
              Detected {new Date(threat.created_at).toLocaleString()}
            </div>
          </div>

          <details
            className={`tech-details rounded-xl border transition-colors ${techOpen ? 'border-abyss-600/70 bg-abyss-850/50' : 'border-abyss-700/50 bg-abyss-850/30'}`}
            open={techOpen}
            onToggle={(e) => setTechOpen((e.target as HTMLDetailsElement).open)}
          >
            <summary className="flex items-center justify-between px-4 py-3.5 cursor-pointer list-none select-none">
              <span className="flex items-center gap-2 text-sm font-medium text-mist-300">
                <IconChevronDown className={`w-4 h-4 transition-transform duration-200 ${techOpen ? 'rotate-180' : ''}`} />
                Technical Details
              </span>
              <span className="text-[11px] text-mist-500">IDs, timestamps & raw data</span>
            </summary>
            <div className="px-4 pb-4 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {detailRow('Threat ID', <span className="font-mono text-xs">{threat.id}</span>)}
                {detailRow('Candidate ID', <span className="font-mono text-xs">{threat.candidate.id}</span>)}
                {detailRow('Created', new Date(threat.created_at).toLocaleString())}
                {detailRow('Last Updated', new Date(threat.updated_at).toLocaleString())}
              </div>
              {threat.candidate.username && detailRow('Username', <span className="font-mono text-xs">{threat.candidate.username}</span>)}
              {threat.candidate.app_id && detailRow('App ID', <span className="font-mono text-xs">{threat.candidate.app_id}</span>)}
              {threat.candidate.bundle_id && detailRow('Bundle ID', <span className="font-mono text-xs">{threat.candidate.bundle_id}</span>)}
              {threat.candidate.publisher && detailRow('Publisher', threat.candidate.publisher)}
              {threat.candidate.store_url && (
                <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-[11px] font-medium text-mist-500 uppercase tracking-wider mb-1">Store URL</p>
                  <a
                    href={threat.candidate.store_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-pulse-300 hover:text-pulse-200 break-all font-mono"
                  >
                    {threat.candidate.store_url}
                  </a>
                </div>
              )}
              {threat.notes.length > 0 && (
                <div className="bg-abyss-850/70 border border-abyss-700/50 rounded-xl px-4 py-3">
                  <p className="text-[11px] font-medium text-mist-500 uppercase tracking-wider mb-2">Analyst Notes</p>
                  <ul className="list-disc list-inside space-y-1">
                    {threat.notes.map((note, index) => (
                      <li key={index} className="text-xs text-mist-300">{note}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="bg-abyss-950/70 border border-abyss-700/40 rounded-xl px-4 py-3 overflow-x-auto">
                <p className="text-[11px] font-medium text-mist-500 uppercase tracking-wider mb-2">Raw Threat Record</p>
                <pre className="text-[11px] font-mono text-mist-400 leading-relaxed whitespace-pre-wrap break-all">
                  {JSON.stringify(threat, null, 2)}
                </pre>
              </div>
            </div>
          </details>
        </div>

        <div className="flex justify-end gap-3 p-6 border-t border-abyss-700/60 sticky bottom-0 bg-abyss-900/95 backdrop-blur rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-abyss-800 hover:bg-abyss-700/70 text-sm font-medium text-mist-200 border border-abyss-700/70 transition-all focus-ring"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default ThreatDetails
