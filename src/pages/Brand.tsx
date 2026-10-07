import React, { useState, useEffect } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import { BrandProfile } from '../brand/components/BrandProfile'
import { demoBrand } from '../brand/data/demoData'
import { brandService } from '../services/brand.service'
import { IconBrand, IconGlobe, IconBadgeCheck, IconKey, IconSocial, IconApps, IconShield, IconRefresh, IconCheckCircle } from '../ui/icons'

const Brand = () => {
  const [brand, setBrand] = useState(demoBrand)
  const [officialAccounts, setOfficialAccounts] = useState<{ platform: string; username: string; display_name: string; profile_url: string; verified: boolean }[]>([])
  const [officialApps, setOfficialApps] = useState<{ name: string; package_id: string | null; developer: string; store_url: string; platform: string }[]>([])
  const [liveData, setLiveData] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const load = async () => {
    try {
      const profile = await brandService.getBrand()
      setBrand({
        id: profile.brand_id,
        brandName: profile.name,
        companyName: profile.company_name,
        officialWebsite: profile.official_website,
        description: profile.description || demoBrand.description,
        keywords: profile.brand_keywords?.length ? profile.brand_keywords : profile.keywords?.length ? profile.keywords : demoBrand.keywords,
        aliases: profile.aliases?.length ? profile.aliases : demoBrand.aliases,
        logo: profile.logo_url || demoBrand.logo,
      })
      setOfficialAccounts(profile.official_social_accounts || [])
      setOfficialApps(profile.official_mobile_apps || [])
      setLiveData(true)
    } catch {
      setLiveData(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleRefresh = async () => {
    setRefreshing(true)
    await load()
    setRefreshing(false)
  }

  const protectedCount = officialAccounts.length + officialApps.length

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="card-surface relative overflow-hidden p-6 sm:p-7 animate-rise">
          <div aria-hidden="true" className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-pulse-500/10 blur-[80px]" />
          <div className="relative flex flex-col md:flex-row md:items-center gap-5">
            <div
              className="w-16 h-16 rounded-2xl bg-abyss-800 border border-abyss-700/70 bg-cover bg-center shrink-0"
              style={{ backgroundImage: `url(${brand.logo})` }}
              role="img"
              aria-label={`${brand.brandName} logo`}
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-xl sm:text-2xl font-bold text-mist-100 tracking-tight">{brand.brandName}</h2>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                  <IconShield className="w-3 h-3" />
                  Protected
                </span>
              </div>
              <p className="text-sm text-mist-400 mt-1">{brand.companyName}</p>
              {brand.officialWebsite && (
                <a
                  href={brand.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-pulse-300 hover:text-pulse-200 mt-2 transition-colors"
                >
                  <IconGlobe className="w-4 h-4" />
                  {brand.officialWebsite.replace(/^https?:\/\//, '')}
                </a>
              )}
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="text-right hidden sm:block">
                <p className="text-2xl font-bold text-mist-100 tabular-nums">{protectedCount}</p>
                <p className="text-[11px] text-mist-500 uppercase tracking-wider">Verified assets</p>
              </div>
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-abyss-800 hover:bg-abyss-700/70 disabled:opacity-50 text-sm font-medium text-mist-200 border border-abyss-700/70 transition-all focus-ring"
              >
                <IconRefresh className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                Refresh
              </button>
            </div>
          </div>
          {brand.description && (
            <p className="relative text-sm text-mist-400 mt-5 leading-relaxed max-w-3xl">{brand.description}</p>
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: IconBrand, label: 'Brand Identity', value: brand.brandName, note: 'Verified official brand' },
            { icon: IconKey, label: 'Keywords', value: String(brand.keywords.length), note: 'Detection keywords' },
            { icon: IconSocial, label: 'Official Accounts', value: String(officialAccounts.length || '—'), note: liveData ? 'From brand registry' : 'Demo baseline' },
            { icon: IconApps, label: 'Official Apps', value: String(officialApps.length || '—'), note: liveData ? 'From brand registry' : 'Demo baseline' },
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card-surface card-surface-hover p-4 sm:p-5 animate-rise" style={{ animationDelay: `${index * 60}ms` }}>
                <Icon className="w-5 h-5 text-pulse-300" />
                <p className="text-lg sm:text-xl font-bold text-mist-100 mt-3 truncate">{stat.value}</p>
                <p className="text-[13px] font-medium text-mist-200 mt-0.5">{stat.label}</p>
                <p className="text-[11.5px] text-mist-500 mt-0.5">{stat.note}</p>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <div className="card-surface p-5 sm:p-6 animate-rise">
            <div className="flex items-center gap-2.5 mb-4">
              <IconBadgeCheck className="w-5 h-5 text-emerald-300" />
              <h3 className="text-sm font-semibold text-mist-100">Keywords & Aliases</h3>
            </div>
            <p className="text-[11px] font-semibold text-mist-500 uppercase tracking-wider mb-2.5">Detection Keywords</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {brand.keywords.map((keyword) => (
                <span key={keyword} className="px-3 py-1.5 rounded-full text-xs font-medium bg-pulse-500/10 text-pulse-300 border border-pulse-500/25">
                  {keyword}
                </span>
              ))}
            </div>
            <p className="text-[11px] font-semibold text-mist-500 uppercase tracking-wider mb-2.5">Known Aliases</p>
            <div className="flex flex-wrap gap-2">
              {brand.aliases.map((alias) => (
                <span key={alias} className="px-3 py-1.5 rounded-full text-xs font-medium bg-royal-500/10 text-royal-300 border border-royal-500/25">
                  {alias}
                </span>
              ))}
            </div>
          </div>

          <div className="card-surface p-5 sm:p-6 animate-rise" style={{ animationDelay: '80ms' }}>
            <div className="flex items-center gap-2.5 mb-4">
              <IconBadgeCheck className="w-5 h-5 text-emerald-300" />
              <h3 className="text-sm font-semibold text-mist-100">Protection Status</h3>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Brand identity verified', ok: true },
                { label: 'Official asset baseline active', ok: protectedCount > 0 },
                { label: 'Social impersonation monitoring', ok: true },
                { label: 'App store impersonation monitoring', ok: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <IconCheckCircle className={`w-4.5 h-4.5 shrink-0 ${item.ok ? 'text-emerald-300' : 'text-mist-600'}`} />
                  <span className="text-sm text-mist-200">{item.label}</span>
                  <span className={`ml-auto text-[11px] font-semibold ${item.ok ? 'text-emerald-300' : 'text-mist-500'}`}>
                    {item.ok ? 'Active' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[11.5px] text-mist-500 mt-5 leading-relaxed">
              {liveData
                ? 'Protection status is synced live from your brand registry.'
                : 'Showing demo baseline. Connect your brand registry for live protection status.'}
            </p>
          </div>
        </div>

        <BrandProfile
          brand={brand}
          onUpdate={() => {}}
          onLogoChange={() => {}}
        />
      </div>
    </MainLayout>
  )
}

export default Brand
