import { UnifiedThreat, ThreatRiskLevel, ThreatClassification, Signal, Candidate, ThreatSource, ThreatStatus } from '../models/unified-threat'

export const mockSocialThreats: UnifiedThreat[] = [
  {
    id: 'social-1',
    brand_id: 'brand-1',
    source_type: 'social' as const,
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
    } as Candidate,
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
  },
  {
    id: 'social-2',
    brand_id: 'brand-1',
    source_type: 'social' as const,
    platform_or_store: 'instagram',
    candidate: {
      id: 'cand-2',
      name: 'ig_official_deals',
      display_name: 'Official Deals',
      username: 'official_deals_ig',
      platform: 'instagram',
      follower_count: 8940,
      verified: false,
      store_url: 'https://instagram.com/official_deals_ig'
    } as Candidate,
    signals: [
      {
        type: 'brand_keyword',
        description: 'Bio contains brand keyword "TechCorp"',
        severity: 'medium' as const,
        score: 65
      }
    ],
    lookalike: false,
    official_match: true,
    risk_score: 45,
    risk_level: 'medium' as ThreatRiskLevel,
    confidence: 'medium' as const,
    classification: 'cybersquatting' as const,
    reasons: [
      'Uses brand name in handle without authorization'
    ],
    source: 'user_report' as const,
    status: 'under_review' as ThreatStatus,
    created_at: '2026-09-27T14:15:00Z',
    updated_at: '2026-09-27T14:15:00Z',
    notes: ['Initial review in progress']
  },
  {
    id: 'social-3',
    brand_id: 'brand-2',
    source_type: 'social' as const,
    platform_or_store: 'facebook',
    candidate: {
      id: 'cand-3',
      name: 'TechCorp Support',
      display_name: 'TechCorp Support',
      username: 'techcorpsupport',
      platform: 'facebook',
      follower_count: 3210,
      verified: false,
      store_url: 'https://facebook.com/techcorpsupport'
    } as Candidate,
    signals: [
      {
        type: 'profile_image',
        description: 'Profile image uses official logo without permission',
        severity: 'high' as const,
        score: 91
      }
    ],
    lookalike: true,
    official_match: false,
    risk_score: 78,
    risk_level: 'high' as ThreatRiskLevel,
    confidence: 'high' as const,
    classification: 'fraud' as const,
    reasons: [
      'Fake support account requesting financial info',
      'Uses official logo to appear legitimate'
    ],
    source: 'algorithm' as const,
    status: 'resolved' as ThreatStatus,
    created_at: '2026-09-26T09:45:00Z',
    updated_at: '2026-09-26T09:45:00Z',
    notes: ['Resolved: Account suspended by platform']
  },
  {
    id: 'social-4',
    brand_id: 'brand-2',
    source_type: 'social' as const,
    platform_or_store: 'linkedin',
    candidate: {
      id: 'cand-4',
      name: 'Unknown',
      display_name: 'Hiring at TechCorp',
      username: 'techcorp-hiring',
      platform: 'linkedin',
      follower_count: 1250,
      verified: false,
      store_url: 'https://linkedin.com/techcorp-hiring'
    } as Candidate,
    signals: [
      {
        type: 'bio_keyword',
        description: 'Posting fake job offers requesting personal data',
        severity: 'high' as const,
        score: 95
      }
    ],
    lookalike: true,
    official_match: false,
    risk_score: 92,
    risk_level: 'critical' as ThreatRiskLevel,
    confidence: 'high' as const,
    classification: 'fraud' as const,
    reasons: [
      'Fraudulent job posting to harvest personal data',
      'Requests Skype contact for interview'
    ],
    source: 'user_report' as const,
    status: 'active' as ThreatStatus,
    created_at: '2026-09-29T16:20:00Z',
    updated_at: '2026-09-29T16:20:00Z',
    notes: ['High priority - legal team notified']
  }
]

export const mockAppStoreThreats: UnifiedThreat[] = [
  {
    id: 'app-1',
    brand_id: 'brand-1',
    source_type: 'app_store' as const,
    platform_or_store: 'google_play',
    candidate: {
      id: 'cand-1',
      app_id: 'com.faketech.corptools',
      name: 'TechCorp Tools',
      bundle_id: 'com.faketech.corptools',
      publisher: 'Unknown Developer',
      rating: 2.3,
      downloads: 5243,
      price: 'free' as const,
      store_url: 'https://play.google.com/store/apps/details?id=com.faketech.corptools',
      icon_url: 'https://example.com/fake-icon.png',
      screenshots: [
        'https://example.com/screenshot1.png',
        'https://example.com/screenshot2.png'
      ]
    } as Candidate,
    signals: [
      {
        type: 'brand_keyword_in_name',
        description: 'App name contains brand keyword "TechCorp"',
        severity: 'high' as const,
        score: 91
      }
    ],
    lookalike: true,
    official_match: false,
    risk_score: 88,
    risk_level: 'high' as ThreatRiskLevel,
    confidence: 'high' as const,
    classification: 'malware' as const,
    reasons: [
      'Uses brand name to attract downloads',
      'Requested SMS permissions'
    ],
    source: 'algorithm' as const,
    status: 'active' as ThreatStatus,
    created_at: '2026-09-28T14:10:00Z',
    updated_at: '2026-09-28T14:10:00Z',
    notes: []
  },
  {
    id: 'app-2',
    brand_id: 'brand-1',
    source_type: 'app_store' as const,
    platform_or_store: 'apple_app_store',
    candidate: {
      id: 'cand-2',
      app_id: 'com.techcorp.security',
      name: 'TechCorp Security',
      bundle_id: 'com.techcorp.security',
      publisher: 'TechCorp LLC',
      rating: 4.2,
      downloads: 12850,
      price: 'free' as const,
      store_url: 'https://apps.apple.com/us/app/techcorp-security/id1234567890',
      icon_url: 'https://example.com/security-icon.png',
      screenshots: ['https://example.com/ss1.png']
    } as Candidate,
    signals: [
      {
        type: 'icon_similarity',
        description: 'App icon mimics official TechCorp icon',
        severity: 'medium' as const,
        score: 68
      }
    ],
    lookalike: true,
    official_match: true,
    risk_score: 52,
    risk_level: 'medium' as ThreatRiskLevel,
    confidence: 'medium' as const,
    classification: 'brand_infringement' as const,
    reasons: [
      'Similar icon to official app',
      'Lower than expected rating for official app'
    ],
    source: 'partner' as const,
    status: 'under_review' as ThreatStatus,
    created_at: '2026-09-27T11:30:00Z',
    updated_at: '2026-09-27T11:30:00Z',
    notes: ['Apple review requested']
  },
  {
    id: 'app-3',
    brand_id: 'brand-2',
    source_type: 'app_store' as const,
    platform_or_store: 'google_play',
    candidate: {
      id: 'cand-3',
      app_id: 'com.fakesoft.productivity',
      name: 'Productivity Suite',
      bundle_id: 'com.fakesoft.productivity',
      publisher: 'Unknown Developer',
      rating: 1.8,
      downloads: 890,
      price: 'free' as const,
      store_url: 'https://play.google.com/store/apps/details?id=com.fakesoft.productivity',
      icon_url: 'https://example.com/productivity-icon.png',
      screenshots: ['https://example.com/ps1.png']
    } as Candidate,
    signals: [
      {
        type: 'permission_anomaly',
        description: 'App requests SMS and contact permissions unrelated to functionality',
        severity: 'high' as const,
        score: 97
      }
    ],
    lookalike: false,
    official_match: false,
    risk_score: 95,
    risk_level: 'critical' as ThreatRiskLevel,
    confidence: 'high' as const,
    classification: 'malware' as const,
    reasons: [
      'Malicious permissions for data harvesting',
      'Sending SMS to premium rate numbers'
    ],
    source: 'algorithm' as const,
    status: 'dismissed' as ThreatStatus,
    created_at: '2026-09-25T15:45:00Z',
    updated_at: '2026-09-25T15:45:00Z',
    notes: ['Dismissed: False positive from initial scan']
  },
  {
    id: 'app-4',
    brand_id: 'brand-2',
    source_type: 'app_store' as const,
    platform_or_store: 'apple_app_store',
    candidate: {
      id: 'cand-4',
      app_id: 'com.techcorp.wallpaper',
      name: 'TechCorp Wallpapers',
      bundle_id: 'com.techcorp.wallpaper',
      publisher: 'Unknown Developer',
      rating: 3.5,
      downloads: 3421,
      price: 'free' as const,
      store_url: 'https://apps.apple.com/us/app/techcorp-wallpapers/id9876543210',
      icon_url: 'https://example.com/wallpaper-icon.png'
    } as Candidate,
    signals: [
      {
        type: 'brand_keyword_in_description',
        description: 'Description contains brand keyword "TechCorp"',
        severity: 'low' as const,
        score: 35
      }
    ],
    lookalike: false,
    official_match: false,
    risk_score: 28,
    risk_level: 'low' as ThreatRiskLevel,
    confidence: 'low' as const,
    classification: 'monitoring' as const,
    reasons: [
      'Low risk wallpaper app using brand name'
    ],
    source: 'user_report' as const,
    status: 'active' as ThreatStatus,
    created_at: '2026-09-30T08:10:00Z',
    updated_at: '2026-09-30T08:10:00Z',
    notes: ['Monitor only - low risk']
  }
]