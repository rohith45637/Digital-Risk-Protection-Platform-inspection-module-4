import { BACKEND_CONFIG } from './backend.config'

export interface M3AppScanRequest {
  source_type: string
}

export interface M3ScanJobResponse {
  scan_job_id: string
  brand_id: string
  status: string
  source_type: string
  total_candidates: number
  processed_candidates: number
  threats_found: number
  official_apps_found: number
  error_message: string | null
  started_at: string
  completed_at: string
  created_at: string
  updated_at: string
}

export interface M3Brand {
  id: number
  name: string
  website: string
  logo_url: string | null
  description: string | null
  aliases: string[]
  keywords: string[]
  product_names: string[]
  service_names: string[]
  official_developer_names: string[]
  official_email_domains: string[]
  created_at: string
  updated_at: string
}

export interface M3App {
  id: number
  brand_id: number
  name: string
  package_id: string | null
  bundle_id: string | null
  developer_name: string | null
  developer_website: string | null
  developer_email: string | null
  app_icon_url: string | null
  app_description: string | null
  short_description: string | null
  category: string | null
  version: string | null
  rating: number | null
  review_count: number | null
  download_count: number | null
  app_url: string | null
  platform: string
  store: string
  external_links: string[]
  collection_source: string
  is_official: boolean
  detection_status: string
  collected_at: string
  created_at: string
  updated_at: string
}

export interface M3AppsResponse {
  apps: M3App[]
  total: number
  page: number
  page_size: number
}

export interface M3ThreatsResponse {
  threats: unknown[]
  total: number
  page: number
  page_size: number
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`App Store API error ${res.status} for ${url}`)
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
    throw new Error(`App Store API error ${res.status} for ${url}`)
  }
  return (await res.json()) as T
}

export const appStoreService = {
  async health(): Promise<boolean> {
    try {
      const res = await fetch(`${BACKEND_CONFIG.api}/health`, { cache: 'no-store' })
      return res.ok
    } catch {
      return false
    }
  },

  async getBrands(): Promise<M3Brand[]> {
    return getJson<M3Brand[]>(`${BACKEND_CONFIG.api}/api/app-monitoring/`)
  },

  async runScan(brandId: string = BACKEND_CONFIG.demoBrandIdNumeric, sourceType = 'DEMO'): Promise<M3ScanJobResponse> {
    return postJson<M3ScanJobResponse>(
      `${BACKEND_CONFIG.api}/api/scans/brands/${encodeURIComponent(brandId)}/app-scan`,
      { source_type: sourceType } as M3AppScanRequest,
    )
  },

  async getThreats(brandId: string = BACKEND_CONFIG.demoBrandIdNumeric, pageSize = 100): Promise<M3ThreatsResponse> {
    const params = new URLSearchParams({ page_size: String(pageSize) })
    return getJson<M3ThreatsResponse>(
      `${BACKEND_CONFIG.api}/api/scans/brands/${encodeURIComponent(brandId)}/app-threats?${params.toString()}`,
    )
  },

  async getApps(brandId: string = BACKEND_CONFIG.demoBrandIdNumeric, pageSize = 100): Promise<M3AppsResponse> {
    const params = new URLSearchParams({ brand_id: brandId, page_size: String(pageSize) })
    return getJson<M3AppsResponse>(`${BACKEND_CONFIG.api}/api/apps?${params.toString()}`)
  },
}
