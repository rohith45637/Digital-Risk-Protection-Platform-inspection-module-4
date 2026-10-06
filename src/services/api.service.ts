import { UnifiedThreat, ThreatRiskLevel, ThreatStatus, ThreatSourceType } from '../models/unified-threat'
import { M2Adapter } from '../adapters/m2-adapter'
import { M3Adapter } from '../adapters/m3-adapter'
import { threatRepository } from '../core/repository'

let initialized = false

export const initApi = async () => {
  if (!initialized) {
    // Seed with mock data via repository
    await threatRepository.ingestSocial([
      {
        id: 'social-1',
        brand_id: 'brand-1',
        source_type: 'social' as ThreatSourceType,
        platform_or_store: 'twitter',
        candidate: {
          id: 'cand-1',
          name: 'FakeTechCorp',
          display_name: 'Verified Tech',
          username: 'verified_tech_corp',
          platform: 'twitter',
          follower_count: 15230,
          verified: true,
          store_url: 'https://twitter.com/verified_tech_corp'
        } as import('../models/unified-threat').Candidate,
        signals: [
          {
            type: 'username_similarity',
            description: 'Username mimics verified handle with underscore prefix',
            severity: 'high' as const,
            score: 87
          }
        ],
        lookalike: true,
        official_match: false,
        risk_score: 82,
        risk_level: 'high' as ThreatRiskLevel,
        confidence: 'high' as const,
        classification: 'impersonation' as const,
        reasons: [
          'Similar username to official brand',
          'Requests followers for crypto payments'
        ],
        source: 'algorithm' as const,
        status: 'active' as ThreatStatus,
        created_at: '2026-09-28T10:30:00Z',
        updated_at: '2026-09-28T10:30:00Z',
        notes: []
        // @ts-ignore - extra fields
      }
    ])
    initialized = true
  }
}

export interface ThreatFilter {
  source_type?: ThreatSourceType
  risk_level?: ThreatRiskLevel
  status?: ThreatStatus
  query?: string
  page?: number
  pages?: number
}

export interface ThreatListResponse {
  threats: UnifiedThreat[]
  total: number
  page: number
  pages: number
}

export const api = {
  init: initApi,

  // GET /api/threats
  async listThreats(filter?: ThreatFilter): Promise<ThreatListResponse> {
    await initApi()
    let results = await threatRepository.getAll()

    if (filter?.source_type) {
      results = await threatRepository.getBySourceType(filter.source_type)
    }
    if (filter?.risk_level) {
      results = await threatRepository.getByRiskLevel(filter.risk_level)
    }
    if (filter?.status) {
      results = await threatRepository.getByStatus(filter.status)
    }
    if (filter?.query) {
      results = await threatRepository.search(filter.query)
    }

    const page = filter?.page || 1
    const pages = 1
    const start = (page - 1) * 10
    const end = start + 10
    const pagedResults = results.slice(start, end)

    return {
      threats: pagedResults,
      total: results.length,
      page,
      pages
    }
  },

  // GET /api/threats/:id
  async getThreat(id: string): Promise<UnifiedThreat | undefined> {
    await initApi()
    return threatRepository.getById(id)
  },

  // GET /api/threats?source_type=social
  async listBySourceType(sourceType: ThreatSourceType): Promise<UnifiedThreat[]> {
    await initApi()
    return threatRepository.getBySourceType(sourceType)
  },

  // GET /api/threats?risk_level=high
  async listByRiskLevel(riskLevel: ThreatRiskLevel): Promise<UnifiedThreat[]> {
    await initApi()
    return threatRepository.getByRiskLevel(riskLevel)
  },

  // GET /api/threats?status=active
  async listByStatus(status: ThreatStatus): Promise<UnifiedThreat[]> {
    await initApi()
    return threatRepository.getByStatus(status)
  },

  // POST /api/threats/:id/status
  async updateThreatStatus(id: string, status: ThreatStatus, note?: string): Promise<UnifiedThreat> {
    await initApi()
    return threatRepository.updateStatus(id, status, note)
  }
}