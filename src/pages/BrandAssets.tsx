import React from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { AssetRegistry } from '../brand/components/AssetRegistry'
import { demoBrand } from '../brand/data/demoData'
import { IconAssets, IconShield } from '../ui/icons'

const BrandAssets = () => {
  const socialAccounts = [
    { id: '1', platform: 'twitter' as const, url: 'https://twitter.com/securebank', handle: '@securebank', verified: true },
    { id: '2', platform: 'linkedin' as const, url: 'https://linkedin.com/company/securebank', handle: 'SecureBank', verified: true },
    { id: '3', platform: 'youtube' as const, url: 'https://youtube.com/@securebank', handle: '@securebank', verified: true },
  ]

  const mobileApps = [
    { id: '1', name: 'SecureBank Mobile', packageId: 'com.securebank.mobile', developer: 'SecureBank Financial Services Inc.', storeUrl: 'https://play.google.com/store/apps/details?id=com.securebank.mobile', logo: 'https://securebank.com/logo.png', description: 'Official SecureBank mobile banking app.' },
    { id: '2', name: 'SecureBank Business', packageId: 'com.securebank.business', developer: 'SecureBank Financial Services Inc.', storeUrl: 'https://apps.apple.com/app/securebank-business', logo: 'https://securebank.com/logo.png', description: 'Business banking and treasury management.' },
  ]

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface relative overflow-hidden p-6 sm:p-7 animate-rise">
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-royal-500/10 blur-[80px]" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-500 to-royal-600 flex items-center justify-center text-abyss-950 glow-cyan shrink-0">
              <IconAssets className="w-7 h-7" strokeWidth={2.2} />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">
                Official Asset <span className="text-gradient">Registry</span>
              </h2>
              <p className="text-sm text-mist-400 mt-1.5 leading-relaxed max-w-2xl">
                Verified official assets that form the trusted baseline for detecting impersonation,
                typosquatting, and brand abuse.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 shrink-0">
              <IconShield className="w-3.5 h-3.5" />
              Verified Baseline
            </span>
          </div>
        </div>

        <AssetRegistry
          brand={demoBrand}
          socialAccounts={socialAccounts}
          mobileApps={mobileApps}
        />
      </div>
    </MainLayout>
  )
}

export default BrandAssets
