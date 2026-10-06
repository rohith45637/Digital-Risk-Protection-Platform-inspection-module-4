import React from 'react'
import { UnifiedThreat, ThreatStatus } from '../../models/unified-threat'

interface ThreatDetailsProps {
  threat: UnifiedThreat
  onClose: () => void
  onStatusChange: (id: string, status: ThreatStatus) => void
}

const ThreatDetails = ({ threat, onClose, onStatusChange }: ThreatDetailsProps) => {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-lg max-w-3xl w-full max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white">Threat Details</h3>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 mb-1">Threat ID</p>
              <p className="text-sm text-white font-mono">{threat.id}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Brand ID</p>
              <p className="text-sm text-white">{threat.brand_id}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Source Type</p>
              <p className="text-sm text-white capitalize">{threat.source_type}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Platform / Store</p>
              <p className="text-sm text-white capitalize">{threat.platform_or_store.replace('_', ' ')}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Risk Score</p>
              <p className="text-sm text-white">{threat.risk_score}/100</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Risk Level</p>
              <span className={`inline-block px-2 py-0.5 rounded text-xs border ${
                threat.risk_level === 'critical' ? 'bg-red-900/30 text-red-400 border-red-800' :
                threat.risk_level === 'high' ? 'bg-orange-900/30 text-orange-400 border-orange-800' :
                threat.risk_level === 'medium' ? 'bg-yellow-900/30 text-yellow-400 border-yellow-800' :
                'bg-green-900/30 text-green-400 border-green-800'
              }`}>
                {threat.risk_level}
              </span>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Confidence</p>
              <p className="text-sm text-white capitalize">{threat.confidence}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Classification</p>
              <p className="text-sm text-white capitalize">{threat.classification.replace('_', ' ')}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Status</p>
              <select
                value={threat.status}
                onChange={(e) => onStatusChange(threat.id, e.target.value as ThreatStatus)}
                className="bg-slate-800 border border-slate-700 rounded px-2 py-1 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="under_review">Investigating</option>
                <option value="resolved">Resolved</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Created</p>
              <p className="text-sm text-white">{new Date(threat.created_at).toLocaleString()}</p>
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-2">Candidate Information</p>
            <div className="bg-slate-800/50 border border-slate-700 rounded p-4">
              <p className="text-sm text-white font-medium">{threat.candidate.name}</p>
              {threat.candidate.display_name && (
                <p className="text-xs text-slate-400 mt-1">Display: {threat.candidate.display_name}</p>
              )}
              {threat.candidate.username && (
                <p className="text-xs text-slate-400">Username: {threat.candidate.username}</p>
              )}
              {threat.candidate.platform && (
                <p className="text-xs text-slate-400">Platform: {threat.candidate.platform}</p>
              )}
              {threat.candidate.follower_count !== undefined && (
                <p className="text-xs text-slate-400">Followers: {threat.candidate.follower_count.toLocaleString()}</p>
              )}
              {threat.candidate.verified !== undefined && (
                <p className="text-xs text-slate-400">Verified: {threat.candidate.verified ? 'Yes' : 'No'}</p>
              )}
              {threat.candidate.app_id && (
                <p className="text-xs text-slate-400">App ID: {threat.candidate.app_id}</p>
              )}
              {threat.candidate.bundle_id && (
                <p className="text-xs text-slate-400">Bundle ID: {threat.candidate.bundle_id}</p>
              )}
              {threat.candidate.publisher && (
                <p className="text-xs text-slate-400">Publisher: {threat.candidate.publisher}</p>
              )}
              {threat.candidate.rating !== undefined && (
                <p className="text-xs text-slate-400">Rating: {threat.candidate.rating}/5</p>
              )}
              {threat.candidate.downloads !== undefined && (
                <p className="text-xs text-slate-400">Downloads: {threat.candidate.downloads.toLocaleString()}</p>
              )}
              {threat.candidate.price && (
                <p className="text-xs text-slate-400">Price: {threat.candidate.price}</p>
              )}
              {threat.candidate.store_url && (
                <p className="text-xs text-slate-400">Store URL: {threat.candidate.store_url}</p>
              )}
            </div>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-2">Reasons</p>
            <ul className="list-disc list-inside space-y-1">
              {threat.reasons.map((reason, index) => (
                <li key={index} className="text-sm text-slate-300">{reason}</li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs text-slate-400 mb-2">Signals ({threat.signals.length})</p>
            <div className="space-y-2">
              {threat.signals.map((signal, index) => (
                <div key={index} className="bg-slate-800/50 border border-slate-700 rounded p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-300 capitalize">{signal.type.replace(/_/g, ' ')}</span>
                    <span className={`px-2 py-0.5 rounded text-xs ${
                      signal.severity === 'high' ? 'bg-red-900/30 text-red-400' :
                      signal.severity === 'medium' ? 'bg-yellow-900/30 text-yellow-400' :
                      'bg-green-900/30 text-green-400'
                    }`}>
                      {signal.severity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{signal.description}</p>
                  <p className="text-xs text-slate-500 mt-1">Score: {signal.score}/100</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-slate-400 mb-1">Lookalike</p>
              <p className="text-sm text-white">{threat.lookalike ? 'Yes' : 'No'}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400 mb-1">Official Match</p>
              <p className="text-sm text-white">{threat.official_match ? 'Yes' : 'No'}</p>
            </div>
          </div>

          {threat.notes.length > 0 && (
            <div>
              <p className="text-xs text-slate-400 mb-2">Notes</p>
              <ul className="list-disc list-inside space-y-1">
                {threat.notes.map((note, index) => (
                  <li key={index} className="text-sm text-slate-300">{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-3 p-6 border-t border-slate-800">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-md border border-slate-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default ThreatDetails
