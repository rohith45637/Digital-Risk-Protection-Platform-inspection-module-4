import { UnifiedThreat, ThreatRiskLevel, ThreatStatus, Signal, Candidate } from '../models/unified-threat'
import { mockSocialThreats, mockAppStoreThreats } from '../data/mock-fixtures'

// Adapter function: transforms M2 social threat raw data into UnifiedThreat
const normalizeM2Social = (threat: any): UnifiedThreat => {
  return {
    id: threat.id || `social-${Date.now()}`,
    brand_id: threat.brand_id || '',
    source_type: 'social',
    platform_or_store: threat.platform || 'twitter',
    candidate: {
      id: threat.candidate?.id || 'cand-default',
      name: threat.candidate?.display_name || threat.candidate?.username || 'Unknown',
      display_name: threat.candidate?.display_name,
      username: threat.candidate?.username,
      platform: threat.candidate?.platform || 'twitter',
      follower_count: threat.candidate?.follower_count || 0,
      verified: !!threat.candidate?.verified,
      store_url: threat.candidate?.store_url || `https://${threat.platform}.com/${threat.candidate?.username}`
    } as Candidate,
    signals: (threat.signals || []).map((s: any) => ({
      type: s.type || '',
      description: s.description || '',
      severity: s.severity || 'low',
      score: s.score ?? 0
    })),
    lookalike: !!threat.lookalike,
    official_match: !!threat.official_match,
    risk_score: threat.risk_score ?? 0,
    risk_level: (threat.risk_level || 'medium') as ThreatRiskLevel,
    confidence: (threat.confidence || 'medium') as 'low' | 'medium' | 'high',
    classification: (threat.classification || 'monitoring'),
    reasons: threat.reasons || [],
    source: (threat.source || 'algorithm'),
    status: threat.status || 'active' as ThreatStatus,
    created_at: threat.created_at || new Date().toISOString(),
    updated_at: threat.updated_at || new Date().toISOString(),
    notes: threat.notes || []
  }
}

// Adapter function: transforms M3 app store threat raw data into UnifiedThreat
const normalizeM3AppStore = (threat: any): UnifiedThreat => {
  return {
    id: threat.id || `app-${Date.now()}`,
    brand_id: threat.brand_id || '',
    source_type: 'app_store',
    platform_or_store: threat.platform || 'google_play',
    candidate: {
      id: threat.candidate?.app_id || 'cand-default',
      name: threat.candidate?.name || 'Unknown App',
      display_name: threat.candidate?.name,
      app_id: threat.candidate?.app_id || '',
      bundle_id: threat.candidate?.bundle_id || '',
      publisher: threat.candidate?.publisher || 'Unknown Developer',
      rating: threat.candidate?.rating ?? 0,
      downloads: threat.candidate?.downloads,
      price: threat.candidate?.price || 'free' as const,
      store_url: threat.candidate?.store_url || '',
      icon_url: threat.candidate?.icon_url,
      screenshots: threat.candidate?.screenshots || []
  } as Candidate,
    signals: (threat.signals || []).map((s: any) => ({
      type: s.type || '',
      description: s.description || '',
      severity: s.severity || 'low',
      score: s.score ?? 0
    })),
    lookalike: !!threat.lookalike,
    official_match: !!threat.official_match,
    risk_score: threat.risk_score ?? 0,
    risk_level: (threat.risk_level || 'medium') as ThreatRiskLevel,
    confidence: (threat.confidence || 'medium') as 'low' | 'medium' | 'high',
    classification: (threat.classification || 'monitoring'),
    reasons: threat.reasons || [],
    source: (threat.source || 'algorithm'),
    status: threat.status || 'active' as ThreatStatus,
    created_at: threat.created_at || new Date().toISOString(),
    updated_at: threat.updated_at || new Date().toISOString(),
    notes: threat.notes || []
  }
}

let threats: UnifiedThreat[] = [...mockSocialThreats, ...mockAppStoreThreats]
let nextId = 5

export const threatRepository = {
  async ingestSocial(rawThreats: any[]): Promise<UnifiedThreat[]> {
    const normalized: UnifiedThreat[] = []
    for (const threat of rawThreats) {
      const unified = normalizeM2Social(threat)
      unified.id = `social-${nextId++}`
      normalized.push(unified)
    }
    threats = [...threats, ...normalized]
    return normalized
  },

  async ingestAppStore(rawThreats: any[]): Promise<UnifiedThreat[]> {
    const normalized: UnifiedThreat[] = []
    for (const threat of rawThreats) {
      const unified = normalizeM3AppStore(threat)
      unified.id = `app-${nextId++}`
      normalized.push(unified)
    }
    threats = [...threats, ...normalized]
    return normalized
  },

  async ingestWebsite(rawThreats: any[]): Promise<UnifiedThreat[]> {
    const normalized: UnifiedThreat[] = []
    for (const threat of rawThreats) {
      const unified: UnifiedThreat = {
        id: threat.id || `web-${nextId++}`,
        brand_id: threat.brand_id || '',
        source_type: 'website',
        platform_or_store: threat.domain || threat.url || 'unknown',
        candidate: {
          id: threat.domain || threat.url || 'cand-default',
          name: threat.domain || threat.url || 'Unknown Website',
          display_name: threat.domain,
          store_url: threat.url || threat.domain || '',
        } as Candidate,
        signals: (threat.signals || []).map((s: any) => ({
          type: s.type || '',
          description: s.description || '',
          severity: s.severity || 'low',
          score: s.score ?? 0
        })),
        lookalike: !!threat.lookalike,
        official_match: !!threat.is_official_domain,
        risk_score: threat.risk_score ?? 0,
        risk_level: (threat.risk_level || 'medium') as ThreatRiskLevel,
        confidence: (threat.confidence || 'medium') as 'low' | 'medium' | 'high',
        classification: (threat.classification || 'monitoring') as any,
        reasons: threat.reasons || [],
        source: (threat.source || 'algorithm'),
        status: (threat.status || 'active') as ThreatStatus,
        created_at: threat.scanned_at || threat.created_at || new Date().toISOString(),
        updated_at: threat.scanned_at || threat.updated_at || new Date().toISOString(),
        notes: threat.notes || [],
      }
      normalized.push(unified)
    }
    threats = [...threats, ...normalized]
    return normalized
  },

  async setSourceThreats(sourceType: 'social' | 'app_store' | 'website', rawThreats: any[]): Promise<UnifiedThreat[]> {
    const normalized: UnifiedThreat[] = []
    for (const threat of rawThreats) {
      const unified = sourceType === 'social' ? normalizeM2Social(threat) : sourceType === 'app_store' ? normalizeM3AppStore(threat) : threat
      unified.id = `${sourceType === 'social' ? 'social' : sourceType === 'app_store' ? 'app' : 'web'}-${nextId++}`
      normalized.push(unified)
    }
    threats = [...threats.filter(t => t.source_type !== sourceType), ...normalized]
    return normalized
  },

  async clearSource(sourceType: 'social' | 'app_store' | 'website'): Promise<void> {
    threats = threats.filter(t => t.source_type !== sourceType)
  },

  async getAll(): Promise<UnifiedThreat[]> {
    return threats
  },

  async getById(id: string): Promise<UnifiedThreat | undefined> {
    return threats.find(t => t.id === id)
  },

  async getBySourceType(sourceType: 'social' | 'app_store' | 'website'): Promise<UnifiedThreat[]> {
    return threats.filter(t => t.source_type === sourceType)
  },

  async getByRiskLevel(riskLevel: ThreatRiskLevel): Promise<UnifiedThreat[]> {
    return threats.filter(t => t.risk_level === riskLevel)
  },

  async getByStatus(status: ThreatStatus): Promise<UnifiedThreat[]> {
    return threats.filter(t => t.status === status)
  },

  async search(query: string): Promise<UnifiedThreat[]> {
    const lowerQuery = query.toLowerCase()
    return threats.filter(
      t =>
        t.candidate.name.toLowerCase().includes(lowerQuery) ||
        t.candidate.username?.toLowerCase().includes(lowerQuery) ||
        t.reasons.some(r => r.toLowerCase().includes(lowerQuery)) ||
        t.classification.toLowerCase().includes(lowerQuery) ||
        t.platform_or_store.toLowerCase().includes(lowerQuery)
    )
  },

  async updateStatus(id: string, status: ThreatStatus, note?: string): Promise<UnifiedThreat> {
    const index = threats.findIndex(t => t.id === id)
    if (index === -1) {
      throw new Error(`Threat not found: ${id}`)
    }
    const updated = {
      ...threats[index],
      status,
      ...(note !== undefined && { notes: [...threats[index].notes, note] }),
      updated_at: new Date().toISOString(),
    }
    threats[index] = updated
    return updated
  }
}