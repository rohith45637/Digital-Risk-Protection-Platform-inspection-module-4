import { BACKEND_CONFIG } from './backend.config'

export interface BrandSocialAccount {
  platform: string
  username: string
  display_name: string
  profile_url: string
  verified: boolean
  asset_id: string
}

export interface BrandMobileApp {
  app_id: string
  name: string
  package_id: string | null
  bundle_id: string | null
  developer: string
  store_url: string
  store: string
  platform: string
  logo_url: string
  description: string
}

export interface BrandProfile {
  brand_id: string
  name: string
  company_name: string
  official_website: string
  official_domain: string
  description: string
  brand_keywords: string[]
  keywords: string[]
  aliases: string[]
  registered_names: string[]
  logo_url: string
  contact_email: string
  contact_phone: string
  official_social_accounts: BrandSocialAccount[]
  official_mobile_apps: BrandMobileApp[]
  brand_fingerprint: {
    officialBrandName: string
    normalizedName: string
    similarityEngine: string
    candidateName: string
    similarityScore: number
  }
}

async function getJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Brand API error ${res.status} for ${url}`)
  }
  return (await res.json()) as T
}

export const brandService = {
  async health(): Promise<boolean> {
    try {
      const res = await fetch(`${BACKEND_CONFIG.api}/health`, { cache: 'no-store' })
      return res.ok
    } catch {
      return false
    }
  },

  async getBrand(brandId: string = BACKEND_CONFIG.demoBrandId): Promise<BrandProfile> {
    return getJson<BrandProfile>(`${BACKEND_CONFIG.api}/api/brands/${encodeURIComponent(brandId)}`)
  },

  async listBrands(): Promise<BrandProfile[]> {
    return getJson<BrandProfile[]>(`${BACKEND_CONFIG.api}/api/brands`)
  },
}
