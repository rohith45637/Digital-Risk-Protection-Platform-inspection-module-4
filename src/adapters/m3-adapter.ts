import { UnifiedThreat, ThreatSourceType, ThreatRiskLevel, ThreatClassification, Signal, ThreatSource, ThreatStatus } from '../models/unified-threat'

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
  classification: 'malware' | 'brand_infringement' | 'privacy_violation' | 'scam' | 'monitoring'
  reasons: string[]
  source: 'algorithm' | 'user_report' | 'partner'
  status: 'active' | 'resolved' | 'dismissed'
  created_at: string
  updated_at: string
}

export interface M3Adapter {
  normalize(threat: M3AppThreat): UnifiedThreat
  mapRiskLevel(level: string): ThreatRiskLevel
  mapClassification(classification: string): ThreatClassification
  getPlatformClassName(platform: string): string
}