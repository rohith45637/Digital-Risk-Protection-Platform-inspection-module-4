import { BACKEND_CONFIG } from './backend.config'

export interface M2ScanRequest {
  brand_id: string
  use_demo_data?: boolean
  platforms?: string[]
}

export interface M2ScanJobResponse {
  job_id: string
  brand_id: string
  status: string
  platforms: string[] | null
  total_candidates: number
  processed_candidates: number
  threats_found: number
  official_accounts_found: number
  error_message: string | null
  started_at: string
  completed_at: string
  created_at: string
  updated_at: string
}

export interface M2Candidate {
  id: string
  brand_id: string
  platform: string
  username: string
  display_name: string
  profile_url: string
  bio: string | null
  profile_image_url: string | null
  logo_image_url: string | null
  followers_count: number
  following_count: number
  verification_status: string
  external_links: string[]
  contact_information: Record<string, unknown>
  collection_source: string
  collected_at: string
  created_at: string
  updated_at: string
}

export interface M2CandidatesResponse {
  candidates: M2Candidate[]
  total: number
  page: number
  page_size: number
}

export interface M2Account {
  id: string
  brand_id: string
  platform: string
  username: string
  display_name: string
  profile_url: string
  followers_count: number
  verification_status: string
  is_official: boolean
  detection_status: string
  collection_source: string
  collected_at: string
  created_at: string
  updated_at: string
}

export interface M2AccountsResponse {
  accounts: M2Account[]
  total: number
  page: number
  page_size: number
}

export interface M2ThreatsResponse {
  threats: unknown[]
  total: number
  page: number
  page_size: number
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Social API error ${res.status} for ${url}`)
  }
  return (await res.json()) as T
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    throw new Error(`Social API error ${res.status} for ${url}`)
  }
  return (await res.json()) as T
}

export const socialService = {
  async health(): Promise<boolean> {
    try {
      const res = await fetch(`${BACKEND_CONFIG.api}/health`, { cache: 'no-store' })
      return res.ok
    } catch {
      return false
    }
  },

  async getBrandProfile(brandId: string = BACKEND_CONFIG.demoBrandId) {
    return getJson(`${BACKEND_CONFIG.api}/api/brands/${encodeURIComponent(brandId)}/profile`)
  },

  async runScan(request: M2ScanRequest): Promise<M2ScanJobResponse> {
    return postJson<M2ScanJobResponse>(`${BACKEND_CONFIG.api}/api/scan`, request)
  },

  async getThreats(brandId: string = BACKEND_CONFIG.demoBrandId, includeOfficial = true, pageSize = 100): Promise<M2ThreatsResponse> {
    const params = new URLSearchParams({
      brand_id: brandId,
      include_official: String(includeOfficial),
      page_size: String(pageSize),
    })
    return getJson<M2ThreatsResponse>(`${BACKEND_CONFIG.api}/api/threats?${params.toString()}`)
  },

  async getCandidates(brandId: string = BACKEND_CONFIG.demoBrandId, pageSize = 100): Promise<M2CandidatesResponse> {
    const params = new URLSearchParams({ brand_id: brandId, page_size: String(pageSize) })
    return getJson<M2CandidatesResponse>(`${BACKEND_CONFIG.api}/api/candidates?${params.toString()}`)
  },

  async getAccounts(brandId: string = BACKEND_CONFIG.demoBrandId, pageSize = 100): Promise<M2AccountsResponse> {
    const params = new URLSearchParams({ brand_id: brandId, page_size: String(pageSize) })
    return getJson<M2AccountsResponse>(`${BACKEND_CONFIG.api}/api/accounts?${params.toString()}`)
  },
}
