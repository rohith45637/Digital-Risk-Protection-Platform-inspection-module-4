export type ThreatRiskLevel = "low" | "medium" | "high" | "critical"
export type ThreatConfidence = "low" | "medium" | "high"
export type ThreatClassification =
  | "impersonation" | "cybersquatting" | "phishing" | "fraud" | "malware"
  | "brand_infringement" | "privacy_violation" | "scam" | "monitoring"
export type ThreatStatus = "active" | "under_review" | "resolved" | "dismissed"
export type ThreatSource = "algorithm" | "user_report" | "partner"
export type ThreatSourceType = "social" | "app_store" | "website"

export interface Signal {
  type: string
  description: string
  severity: "low" | "medium" | "high"
  score: number // 0-100
}

export interface Candidate {
  id: string
  name: string
  display_name?: string
  username?: string
  platform?: string
  follower_count?: number
  verified?: boolean
  app_id?: string
  bundle_id?: string
  publisher?: string
  rating?: number
  downloads?: number
  price?: "free" | "paid"
  store_url: string
  icon_url?: string
  screenshots?: string[]
}

export interface UnifiedThreat {
  id: string
  brand_id: string
  source_type: ThreatSourceType
  platform_or_store: string
  candidate: Candidate
  signals: Signal[]
  lookalike: boolean
  official_match: boolean
  risk_score: number // 0-100
  risk_level: ThreatRiskLevel
  confidence: ThreatConfidence
  classification: ThreatClassification
  reasons: string[]
  source: ThreatSource
  status: ThreatStatus
  created_at: string
  updated_at: string
  resolved_at?: string
  resolved_by?: string
  notes: string[]
  displayed_risk?: string
  match_score?: number
}