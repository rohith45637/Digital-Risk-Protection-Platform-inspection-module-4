import { UnifiedThreat, ThreatRiskLevel, ThreatClassification, ThreatStatus } from '../models/unified-threat'

export interface M2SocialThreat {
  id: string
  brand_id: string
  source_type: 'social'
  platform: 'twitter' | 'instagram' | 'facebook' | 'linkedin' | 'tiktok'
  candidate: {
    username: string
    display_name: string
    follower_count: number
    verified: boolean
    profile_image?: string
  }
  signals: Array<{
    type: 'username_similarity' | 'brand_keyword' | 'profile_image' | 'bio_keyword'
    description: string
    severity: 'low' | 'medium' | 'high'
    score: number
  }>
  lookalike: boolean
  official_match: boolean
  risk_score: number
  risk_level: 'low' | 'medium' | 'high' | 'critical'
  confidence: 'low' | 'medium' | 'high'
  classification: 'impersonation' | 'cybersquatting' | 'phishing' | 'fraud' | 'monitoring' | 'brand_infringement' | 'privacy_violation' | 'scam'
  reasons: string[]
  source: 'algorithm' | 'user_report' | 'partner'
  status: 'active' | 'under_review' | 'resolved' | 'dismissed'
  created_at: string
  updated_at: string
}

export interface M2ApiThreat {
  id: string
  brand_id: string
  source_type: string
  platform: string
  candidate: {
    id: string
    username: string
    display_name: string
    follower_count?: number
    verified?: boolean
    profile_url?: string
    platform?: string
    bio?: string
    [key: string]: unknown
  }
  signals?: Record<string, unknown>
  lookalike?: { detected?: boolean; pattern?: string; [key: string]: unknown }
  official_match?: { is_official?: boolean; matched_asset_id?: string; [key: string]: unknown }
  risk_score: number
  risk_level: string
  confidence: number
  classification: string
  reasons?: string[]
  source?: Record<string, unknown>
  status: string
}

export function mapM2RiskLevel(level: string): ThreatRiskLevel {
  const v = (level || 'medium').toLowerCase()
  if (v === 'critical') return 'critical'
  if (v === 'high') return 'high'
  if (v === 'low') return 'low'
  return 'medium'
}

export function mapM2Classification(classification: string): ThreatClassification {
  const v = (classification || 'monitoring').toUpperCase()
  switch (v) {
    case 'LIKELY_IMPERSONATION':
    case 'HIGH_RISK_IMPERSONATION':
      return 'impersonation'
    case 'SUSPICIOUS':
      return 'brand_infringement'
    case 'PHISHING':
      return 'phishing'
    case 'FRAUD':
    case 'SCAM':
      return 'fraud'
    case 'CYBERSQUATTING':
      return 'cybersquatting'
    case 'OFFICIAL':
    case 'LIKELY_LEGITIMATE':
    default:
      return 'monitoring'
  }
}

export function mapM2Status(status: string): ThreatStatus {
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

export function mapM2Confidence(confidence: number): 'low' | 'medium' | 'high' {
  if (confidence >= 0.75) return 'high'
  if (confidence >= 0.5) return 'medium'
  return 'low'
}

function severityFor(score: number): 'low' | 'medium' | 'high' {
  if (score >= 70) return 'high'
  if (score >= 40) return 'medium'
  return 'low'
}

export function transformM2ApiThreat(api: M2ApiThreat): M2SocialThreat {
  const signals: M2SocialThreat['signals'] = []
  const s = api.signals || {}
  if (typeof s.name_similarity === 'number') {
    signals.push({
      type: 'username_similarity',
      description: 'Name similarity to official brand',
      severity: severityFor(s.name_similarity),
      score: s.name_similarity,
    })
  }
  if (typeof s.logo_similarity === 'number') {
    signals.push({
      type: 'profile_image',
      description: 'Profile image / logo similarity',
      severity: severityFor(s.logo_similarity),
      score: s.logo_similarity,
    })
  }
  if (typeof s.branding_similarity === 'number') {
    signals.push({
      type: 'bio_keyword',
      description: 'Branding / bio keyword similarity',
      severity: severityFor(s.branding_similarity),
      score: s.branding_similarity,
    })
  }
  if (typeof s.external_domain_similarity === 'number') {
    signals.push({
      type: 'brand_keyword',
      description: 'External domain similarity to official domain',
      severity: severityFor(s.external_domain_similarity),
      score: s.external_domain_similarity,
    })
  }

  const lookalikeDetected = !!(api.lookalike && api.lookalike.detected)
  const lookalikePattern = api.lookalike && api.lookalike.pattern ? String(api.lookalike.pattern) : null
  if (lookalikeDetected && lookalikePattern) {
    signals.push({
      type: 'username_similarity',
      description: `Look-alike pattern detected: ${lookalikePattern.replace(/_/g, ' ')}`,
      severity: 'high',
      score: 80,
    })
  }

  const isOfficial = !!(api.official_match && api.official_match.is_official)

  return {
    id: String(api.id),
    brand_id: api.brand_id || '',
    source_type: 'social',
    platform: (api.platform || 'twitter') as M2SocialThreat['platform'],
    candidate: {
      username: api.candidate?.username || '',
      display_name: api.candidate?.display_name || api.candidate?.username || 'Unknown',
      follower_count: api.candidate?.follower_count || 0,
      verified: !!api.candidate?.verified,
      profile_image: api.candidate?.profile_image as string | undefined,
    },
    signals,
    lookalike: lookalikeDetected,
    official_match: isOfficial,
    risk_score: api.risk_score ?? 0,
    risk_level: mapM2RiskLevel(api.risk_level),
    confidence: mapM2Confidence(api.confidence),
    classification: mapM2Classification(api.classification) as any,
    reasons: api.reasons || [],
    source: 'algorithm',
    status: mapM2Status(api.status),
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
}

export interface M2Adapter {
  normalize(threat: M2SocialThreat): UnifiedThreat
  mapRiskLevel(level: string): ThreatRiskLevel
  mapClassification(classification: string): ThreatClassification
  getPlatformClassName(platform: string): string
}
