import { UnifiedThreat, ThreatRiskLevel, ThreatClassification, Signal, Candidate, ThreatSource, ThreatStatus } from '../models/unified-threat'

export type ThreatSourceType = 'social' | 'app_store' | 'website'

export interface ThreatSourceAdapter {
  normalize(threat: any): UnifiedThreat
  mapRiskLevel(level: string): ThreatRiskLevel
  mapClassification(classification: string): ThreatClassification
  getPlatformClassName(platform: string): string
  validate(threat: any): boolean
}

export interface ThreatRepository {
  ingestSocial(threats: any[]): Promise<UnifiedThreat[]>
  ingestAppStore(threats: any[]): Promise<UnifiedThreat[]>
  ingestWebsite(threats: any[]): Promise<UnifiedThreat[]>
  getAll(): Promise<UnifiedThreat[]>
  getById(id: string): Promise<UnifiedThreat | undefined>
  getBySourceType(sourceType: ThreatSourceType): Promise<UnifiedThreat[]>
  getByRiskLevel(riskLevel: ThreatRiskLevel): Promise<UnifiedThreat[]>
  getByStatus(status: ThreatStatus): Promise<UnifiedThreat[]>
  search(query: string): Promise<UnifiedThreat[]>
  updateStatus(id: string, status: ThreatStatus, note?: string): Promise<UnifiedThreat>
}