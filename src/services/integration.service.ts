import { threatRepository } from '../core/repository'
import { brandService } from './brand.service'
import { socialService, M2ScanRequest } from './social.service'
import { appStoreService } from './appstore.service'
import { transformM2ApiThreat } from '../adapters/m2-adapter'
import { transformM3ApiThreat } from '../adapters/m3-adapter'
import { BACKEND_CONFIG } from './backend.config'

export interface SourceHealth {
  name: string
  available: boolean
  url: string
  detail?: string
}

export interface IntegrationResult {
  socialCount: number
  appStoreCount: number
  brandAvailable: boolean
  socialAvailable: boolean
  appStoreAvailable: boolean
  errors: string[]
}

export const integrationService = {
  async checkHealth(): Promise<SourceHealth[]> {
    const [brandOk, socialOk, appStoreOk] = await Promise.all([
      brandService.health().catch(() => false),
      socialService.health().catch(() => false),
      appStoreService.health().catch(() => false),
    ])

    return [
      { name: 'Brand Protection', available: brandOk, url: BACKEND_CONFIG.api },
      { name: 'Social Monitoring', available: socialOk, url: BACKEND_CONFIG.api },
      { name: 'App Protection', available: appStoreOk, url: BACKEND_CONFIG.api },
    ]
  },

  async syncAll(brandId = BACKEND_CONFIG.demoBrandId, opts?: { runScan?: boolean }): Promise<IntegrationResult> {
    const errors: string[] = []
    let socialCount = 0
    let appStoreCount = 0

    const [brandAvailable, socialAvailable, appStoreAvailable] = await Promise.all([
      brandService.health().catch(() => false),
      socialService.health().catch(() => false),
      appStoreService.health().catch(() => false),
    ])

    if (opts?.runScan && socialAvailable) {
      try {
        const scanRequest: M2ScanRequest = { brand_id: brandId, use_demo_data: true }
        await socialService.runScan(scanRequest)
      } catch (err) {
        errors.push(err instanceof Error ? err.message : 'Social scan failed')
      }
    }

    if (socialAvailable) {
      try {
        const response = await socialService.getThreats(brandId, true, 100)
        const rawThreats = (response.threats || []).map((t: unknown) => transformM2ApiThreat(t as Parameters<typeof transformM2ApiThreat>[0]))
        await threatRepository.setSourceThreats('social', rawThreats)
        socialCount = rawThreats.length
      } catch (err) {
        errors.push(err instanceof Error ? err.message : 'Failed to load social threats')
      }
    }

    if (appStoreAvailable) {
      try {
        const response = await appStoreService.getThreats(BACKEND_CONFIG.demoBrandIdNumeric, 100)
        const rawThreats = (response.threats || []).map((t: unknown) => transformM3ApiThreat(t as Parameters<typeof transformM3ApiThreat>[0]))
        await threatRepository.setSourceThreats('app_store', rawThreats)
        appStoreCount = rawThreats.length
      } catch (err) {
        errors.push(err instanceof Error ? err.message : 'Failed to load app store threats')
      }
    }

    return {
      socialCount,
      appStoreCount,
      brandAvailable,
      socialAvailable,
      appStoreAvailable,
      errors,
    }
  },

  async loadSocialThreats(brandId = BACKEND_CONFIG.demoBrandId): Promise<{ count: number; available: boolean }> {
    const available = await socialService.health().catch(() => false)
    if (!available) return { count: 0, available: false }

    const response = await socialService.getThreats(brandId, true, 100)
    const rawThreats = (response.threats || []).map((t: unknown) => transformM2ApiThreat(t as Parameters<typeof transformM2ApiThreat>[0]))
    await threatRepository.setSourceThreats('social', rawThreats)
    return { count: rawThreats.length, available: true }
  },

  async loadAppStoreThreats(brandId = BACKEND_CONFIG.demoBrandIdNumeric): Promise<{ count: number; available: boolean }> {
    const available = await appStoreService.health().catch(() => false)
    if (!available) return { count: 0, available: false }

    const response = await appStoreService.getThreats(brandId, 100)
    const rawThreats = (response.threats || []).map((t: unknown) => transformM3ApiThreat(t as Parameters<typeof transformM3ApiThreat>[0]))
    await threatRepository.setSourceThreats('app_store', rawThreats)
    return { count: rawThreats.length, available: true }
  },
}
