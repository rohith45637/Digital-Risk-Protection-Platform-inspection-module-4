import { UnifiedThreat, ThreatRiskLevel, ThreatClassification, ThreatStatus } from '../models/unified-threat'

export interface M3AppThreat {
  id: string
  brand_id: string
  source_type: 'app_store'
  platform: 'google_play' | 'apple_app_store'
  candidate: {
    app_id: string
    name: string
    bundle_id: string
    publisher: string
    rating: number
    downloads?: number
    price: 'free' | 'paid'
    store_url: string
    icon_url?: string
    screenshots?: string[]
  }
  signals: Array<{
    type: 'brand_keyword_in_name' | 'brand_keyword_in_description' | 'icon_similarity' | 'screenshot_similarity' | 'permission_anomaly' | 'privacy_policy_violation'
    description: string
    severity: 'low' | 'medium' | 'high'
    score: number
  }>
  lookalike: boolean
  official_match: boolean
  risk_score: number
  risk_level: 'low' | 'medium' | 'high' | 'critical'
  confidence: 'low' | 'medium' | 'high'
  classification: 'malware' | 'brand_infringement' | 'privacy_violation' | 'scam' | 'monitoring' | 'impersonation' | 'cybersquatting' | 'phishing'
  reasons: string[]
  source: 'algorithm' | 'user_report' | 'partner'
  status: 'active' | 'under_review' | 'resolved' | 'dismissed'
  created_at: string
  updated_at: string
}

export interface M3ApiThreat {
  id: string | number
  brand_id: string | number
  source_type: string
  store: string
  candidate: {
    id: string | number
    app_name: string
    normalized_app_name?: string
    package_id?: string
    bundle_id?: string
    developer_name?: string
    developer_website?: string
    developer_email?: string
    app_icon_url?: string
    app_description?: string
    short_description?: string
    category?: string
    version?: string
    rating?: number
    review_count?: number
    download_count?: number
    app_url?: string
    platform?: string
    external_links?: string[]
    [key: string]: unknown
  }
  signals?: Record<string, unknown>
  lookalike?: { detected?: boolean; pattern?: string; [key: string]: unknown }
  official_match?: { id?: string | number; name?: string; package_id?: string; [key: string]: unknown }
  risk_score: number
  risk_level: string
  confidence: number
  classification: string
  reasons?: string[]
  source?: Record<string, unknown>
  status: string
}

export function mapM3RiskLevel(level: string): ThreatRiskLevel {
  const v = (level || 'medium').toLowerCase()
  if (v === 'critical') return 'critical'
  if (v === 'high') return 'high'
  if (v === 'low') return 'low'
  return 'medium'
}

export function mapM3Classification(classification: string): ThreatClassification {
  const v = (classification || 'monitoring').toUpperCase()
  switch (v) {
    case 'LIKELY_IMPERSONATION':
    case 'HIGH_RISK_IMPERSONATION':
      return 'impersonation'
    case 'SUSPICIOUS':
      return 'brand_infringement'
    case 'MALWARE':
      return 'malware'
    case 'PRIVACY_VIOLATION':
      return 'privacy_violation'
    case 'SCAM':
    case 'FRAUD':
      return 'scam'
    case 'CYBERSQUATTING':
      return 'cybersquatting'
    case 'PHISHING':
      return 'phishing'
    case 'OFFICIAL':
    case 'LIKELY_LEGITIMATE':
    default:
      return 'monitoring'
  }
}

export function mapM3Status(status: string): ThreatStatus {
  const v = (status || 'new').toUpperCase()
  switch (v) {
    case 'REVIEWING':
    case 'REVIEWED':
    case 'CONFIRMED':
    case 'ESCALATED':
      return 'under_review'
    case 'DISMISSED':
      return 'dismissed'
    case 'RESOLVED':
      return 'resolved'
    case 'NEW':
    default:
      return 'active'
  }
}

export function mapM3Confidence(confidence: number): 'low' | 'medium' | 'high' {
  if (confidence >= 0.75) return 'high'
  if (confidence >= 0.5) return 'medium'
  return 'low'
}

function severityFor(score: number): 'low' | 'medium' | 'high' {
  if (score >= 70) return 'high'
  if (score >= 40) return 'medium'
  return 'low'
}

function signalTypeForReason(reason: string): M3AppThreat['signals'][number]['type'] {
  const r = reason.toLowerCase()
  if (r.includes('look-alike') || r.includes('lookalike')) return 'icon_similarity'
  if (r.includes('icon') || r.includes('logo')) return 'icon_similarity'
  if (r.includes('screenshot')) return 'screenshot_similarity'
  if (r.includes('permission')) return 'permission_anomaly'
  if (r.includes('privacy') || r.includes('policy')) return 'privacy_policy_violation'
  if (r.includes('name') || r.includes('exact match')) return 'brand_keyword_in_name'
  return 'brand_keyword_in_description'
}

export function transformM3ApiThreat(api: M3ApiThreat): M3AppThreat {
  const signals: M3AppThreat['signals'] = []
  const reasons = api.reasons || []

  const lookalikeDetected = !!(api.lookalike && api.lookalike.detected)
  const lookalikePattern = api.lookalike && api.lookalike.pattern ? String(api.lookalike.pattern) : null
  if (lookalikeDetected && lookalikePattern) {
    signals.push({
      type: 'icon_similarity',
      description: `Look-alike pattern detected: ${lookalikePattern.replace(/_/g, ' ')}`,
      severity: 'high',
      score: 80,
    })
  }

  for (const reason of reasons) {
    signals.push({
      type: signalTypeForReason(reason),
      description: reason,
      severity: severityFor(api.risk_score ?? 0),
      score: Math.min(100, Math.max(0, Math.round(api.risk_score ?? 0))),
    })
  }

  const officialMatched = !!(api.official_match && (api.official_match.id || api.official_match.name || api.official_match.package_id))

  return {
    id: String(api.id),
    brand_id: String(api.brand_id),
    source_type: 'app_store',
    platform: 'google_play',
    candidate: {
      app_id: String(api.candidate?.id ?? api.candidate?.package_id ?? api.id),
      name: api.candidate?.app_name || 'Unknown App',
      bundle_id: api.candidate?.bundle_id || '',
      publisher: api.candidate?.developer_name || 'Unknown Developer',
      rating: api.candidate?.rating ?? 0,
      downloads: api.candidate?.download_count,
      price: 'free',
      store_url: api.candidate?.app_url || '',
      icon_url: api.candidate?.app_icon_url,
      screenshots: [],
    },
    signals,
    lookalike: lookalikeDetected,
    official_match: officialMatched,
    risk_score: api.risk_score ?? 0,
    risk_level: mapM3RiskLevel(api.risk_level),
    confidence: mapM3Confidence(api.confidence),
    classification: mapM3Classification(api.classification) as any,
    reasons,
    source: 'algorithm',
    status: mapM3Status(api.status),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
}

export interface M3Adapter {
  normalize(threat: M3AppThreat): UnifiedThreat
  mapRiskLevel(level: string): ThreatRiskLevel
  mapClassification(classification: string): ThreatClassification
  getPlatformClassName(platform: string): string
}
