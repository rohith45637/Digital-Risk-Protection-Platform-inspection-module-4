import { BACKEND_CONFIG } from './backend.config'

export interface WebsiteScanRequest {
  url: string
  brand_id?: string
}

export interface WebsiteScanResponse {
  scan_id: string
  url: string
  domain: string
  protocol: string
  brand_id: string
  brand_name: string
  official_domain: string | null
  official_website: string | null
  domain_similarity: number
  brand_name_similarity: number
  is_official_domain: boolean
  risk_score: number
  risk_level: 'low' | 'medium' | 'high' | 'critical'
  classification: string
  confidence: 'low' | 'medium' | 'high'
  reasons: string[]
  signals: Array<{ type: string; description: string; severity: 'low' | 'medium' | 'high'; score: number }>
  technical_details: Record<string, any>
  recommended_action: string
  scanned_at: string
}

export interface AppScanRequest {
  identifier: string
  brand_id?: string
  store_url?: string
}

export interface AppScanResponse {
  scan_id: string
  brand_id: string
  brand_name: string
  identifier: string
  app_name: string | null
  package_id: string | null
  bundle_id: string | null
  publisher: string | null
  store: string | null
  official_app: Record<string, any> | null
  official_match: boolean
  risk_score: number
  risk_level: 'low' | 'medium' | 'high' | 'critical'
  classification: string
  confidence: 'low' | 'medium' | 'high'
  reasons: string[]
  signals: Array<{ type: string; description: string; severity: 'low' | 'medium' | 'high'; score: number }>
  technical_details: Record<string, any>
  recommended_action: string
  scanned_at: string
}

async function postJson<T>(url: string, body: any): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Scanner API error ${res.status}: ${text || res.statusText}`)
  }
  return (await res.json()) as T
}

export const scannerService = {
  async scanWebsite(request: WebsiteScanRequest): Promise<WebsiteScanResponse> {
    return postJson<WebsiteScanResponse>(`${BACKEND_CONFIG.api}/api/website-scan`, request)
  },

  async analyzeApp(request: AppScanRequest): Promise<AppScanResponse> {
    return postJson<AppScanResponse>(`${BACKEND_CONFIG.api}/api/app-scan/analyze`, request)
  },
}
