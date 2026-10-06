import { UnifiedThreat, ThreatSourceType, ThreatRiskLevel, ThreatClassification, Signal, ThreatSource, ThreatStatus } from '../models/unified-threat'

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
  classification: 'impersonation' | 'cybersquatting' | 'phishing' | 'fraud' | 'monitoring'
  reasons: string[]
  source: 'algorithm' | 'user_report' | 'partner'
  status: 'active' | 'resolved' | 'dismissed'
  created_at: string
  updated_at: string
}

export interface M2Adapter {
  normalize(threat: M2SocialThreat): UnifiedThreat
  mapRiskLevel(level: string): ThreatRiskLevel
  mapClassification(classification: string): ThreatClassification
  getPlatformClassName(platform: string): string
}