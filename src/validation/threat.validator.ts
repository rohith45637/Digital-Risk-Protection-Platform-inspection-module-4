import { UnifiedThreat, ThreatRiskLevel, ThreatConfidence, ThreatClassification, ThreatStatus, ThreatSourceType, Signal, Candidate } from '../models/unified-threat'

// Validation schemas for UnifiedThreat fields

export const validateUnifiedThreat = (data: any): { valid: boolean; errors: string[] } => {
  const errors: string[] = []

  // Required fields
  if (!data.id) errors.push('Missing required field: id')
  if (!data.brand_id) errors.push('Missing required field: brand_id')
  if (!data.source_type) errors.push('Missing required field: source_type')
  else if (data.source_type !== 'social' && data.source_type !== 'app_store') {
    errors.push('Invalid source_type: must be "social" or "app_store"')
  }

  if (!data.platform_or_store) errors.push('Missing required field: platform_or_store')
  if (!data.candidate) errors.push('Missing required field: candidate')
  else {
    const candidateErrors = validateCandidate(data.candidate)
    errors.push(...candidateErrors)
  }

  if (data.signals === undefined || data.signals === null) {
    errors.push('Missing required field: signals')
  } else {
    if (!Array.isArray(data.signals)) {
      errors.push('signals must be an array')
    } else {
      data.signals.forEach((signal: any, index: number) => {
        const signalErrors = validateSignal(signal, index)
        errors.push(...signalErrors)
      })
    }
  }

  if (data.risk_score === undefined || data.risk_score === null) {
    errors.push('Missing required field: risk_score')
  } else if (typeof data.risk_score !== 'number' || data.risk_score < 0 || data.risk_score > 100) {
    errors.push('Invalid risk_score: must be a number between 0 and 100')
  }

  if (!data.risk_level) errors.push('Missing required field: risk_level')
  else if (!['low', 'medium', 'high', 'critical'].includes(data.risk_level)) {
    errors.push('Invalid risk_level: must be one of "low", "medium", "high", "critical"')
  }

  if (!data.confidence) errors.push('Missing required field: confidence')
  else if (!['low', 'medium', 'high'].includes(data.confidence)) {
    errors.push('Invalid confidence: must be one of "low", "medium", "high"')
  }

  if (!data.classification) errors.push('Missing required field: classification')
  else {
    const validClassifications = [
      'impersonation', 'cybersquatting', 'phishing', 'fraud', 'malware',
      'brand_infringement', 'privacy_violation', 'scam', 'monitoring'
    ]
    if (!validClassifications.includes(data.classification)) {
      errors.push(`Invalid classification: must be one of ${validClassifications.join(', ')}`)
    }
  }

  if (!data.reasons || !Array.isArray(data.reasons)) {
    errors.push('Missing required field: reasons (must be array)')
  } else if (data.reasons.length === 0) {
    errors.push('At least one reason required')
  }

  if (!data.source) errors.push('Missing required field: source')
  else if (data.source !== 'algorithm' && data.source !== 'user_report' && data.source !== 'partner') {
    errors.push('Invalid source: must be "algorithm", "user_report", or "partner"')
  }

  if (!data.status) errors.push('Missing required field: status')
  else if (!['active', 'under_review', 'resolved', 'dismissed'].includes(data.status)) {
    errors.push('Invalid status: must be one of "active", "under_review", "resolved", "dismissed"')
  }

  if (!data.created_at) errors.push('Missing required field: created_at')
  if (!data.updated_at) errors.push('Missing required field: updated_at')

  // Candidate validation
  function validateCandidate(c: any): string[] {
    const candidateErrors: string[] = []
    if (!c.id) candidateErrors.push('Candidate missing id')
    if (!c.name) candidateErrors.push('Candidate missing name')
    if (!c.store_url) candidateErrors.push('Candidate missing store_url')
    return candidateErrors
  }

  // Signal validation
  function validateSignal(s: any, index: number): string[] {
    const signalErrors: string[] = []
    if (!s.type) signalErrors.push(`Signal ${index} missing type`)
    if (!s.description) signalErrors.push(`Signal ${index} missing description`)
    if (!s.severity || !['low', 'medium', 'high'].includes(s.severity)) {
      signalErrors.push(`Signal ${index} invalid severity`)
    }
    if (s.score === undefined || s.score === null || typeof s.score !== 'number' || s.score < 0 || s.score > 100) {
      signalErrors.push(`Signal ${index} invalid score: must be number 0-100`)
    }
    return signalErrors
  }

  return { valid: errors.length === 0, errors }
}

// Export type guard for threat source type
export const isThreatSourceType = (value: string): value is ThreatSourceType => {
  return value === 'social' || value === 'app_store'
}

// Export type guard for threat risk level
export const isThreatRiskLevel = (value: string): value is ThreatRiskLevel => {
  return ['low', 'medium', 'high', 'critical'].includes(value)
}

// Export type guard for threat status
export const isThreatStatus = (value: string): value is ThreatStatus => {
  return ['active', 'under_review', 'resolved', 'dismissed'].includes(value)
}