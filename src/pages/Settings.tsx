import React, { useState, useEffect } from 'react'
import MainLayout from '../ui/layout/MainLayout'
import {
  IconUser,
  IconShield,
  IconBell,
  IconMonitoring,
  IconServer,
  IconCheckCircle,
  IconLock,
  IconDatabase,
  IconZap,
} from '../ui/icons'

interface SettingsState {
  refreshInterval: string
  defaultView: string
  showResolved: boolean
  showDismissed: boolean
  compactMode: boolean
  criticalAlerts: boolean
  highRiskAlerts: boolean
  weeklySummary: boolean
  statusNotifications: boolean
}

const SETTINGS_KEY = 'drp-settings'

const defaultSettings: SettingsState = {
  refreshInterval: '30',
  defaultView: 'dashboard',
  showResolved: true,
  showDismissed: false,
  compactMode: false,
  criticalAlerts: true,
  highRiskAlerts: true,
  weeklySummary: false,
  statusNotifications: true,
}

const Section = ({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: (props: { className?: string }) => React.ReactNode
  title: string
  description: string
  children: React.ReactNode
}) => (
  <div className="card-surface p-5 sm:p-6 animate-rise">
    <div className="flex items-start gap-3.5 mb-5">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pulse-500/15 to-royal-500/15 border border-pulse-500/25 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-pulse-300" />
      </div>
      <div>
        <h3 className="text-sm font-semibold text-mist-100">{title}</h3>
        <p className="text-xs text-mist-500 mt-0.5">{description}</p>
      </div>
    </div>
    {children}
  </div>
)

const Toggle = ({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  description: string
}) => (
  <label className="flex items-center gap-3.5 cursor-pointer group py-2.5">
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={(e) => {
        e.preventDefault()
        onChange(!checked)
      }}
      className={`relative w-10 h-[22px] rounded-full transition-colors duration-200 shrink-0 focus-ring ${
        checked ? 'bg-gradient-to-r from-pulse-500 to-royal-500' : 'bg-abyss-700'
      }`}
    >
      <span
        className={`absolute top-[3px] w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-[22px]' : 'translate-x-[3px]'
        }`}
      />
    </button>
    <span>
      <span className="block text-sm font-medium text-mist-100 group-hover:text-pulse-200 transition-colors">
        {label}
      </span>
      <span className="block text-xs text-mist-500 mt-0.5">{description}</span>
    </span>
  </label>
)

const selectClass =
  'w-full sm:w-72 bg-abyss-850/80 border border-abyss-700/70 rounded-xl px-3.5 py-2.5 text-sm text-mist-100 focus:outline-none focus:border-pulse-500/60 focus:ring-2 focus:ring-pulse-500/15 transition-all cursor-pointer'

const Settings = () => {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY)
      if (stored) {
        setSettings({ ...defaultSettings, ...JSON.parse(stored) })
      }
    } catch {
      // ignore malformed stored settings
    }
  }, [])

  const handleChange = (key: keyof SettingsState, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  const handleSave = () => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch {
      // storage unavailable; keep in-memory settings
    }
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <MainLayout>
      <div className="space-y-6 max-w-4xl">
        {saved && (
          <div className="flex items-center gap-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-sm text-emerald-300 animate-rise">
            <IconCheckCircle className="w-4.5 h-4.5 shrink-0" />
            Settings saved successfully.
          </div>
        )}

        <Section
          icon={IconUser}
          title="Account"
          description="Your profile and access information"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-500/25 to-royal-500/25 border border-pulse-500/30 flex items-center justify-center">
              <IconUser className="w-6 h-6 text-pulse-300" />
            </div>
            <div>
              <p className="text-sm font-semibold text-mist-100">Security Analyst</p>
              <p className="text-xs text-mist-500 mt-0.5">Protection Team · Full access</p>
            </div>
          </div>
        </Section>

        <Section
          icon={IconShield}
          title="Brand Protection"
          description="Configure how protected assets are displayed"
        >
          <div className="space-y-1">
            <Toggle
              checked={settings.showResolved}
              onChange={(v) => handleChange('showResolved', v)}
              label="Show resolved threats"
              description="Display resolved threats in lists and tables"
            />
            <Toggle
              checked={settings.showDismissed}
              onChange={(v) => handleChange('showDismissed', v)}
              label="Show dismissed threats"
              description="Display dismissed threats in lists and tables"
            />
            <Toggle
              checked={settings.compactMode}
              onChange={(v) => handleChange('compactMode', v)}
              label="Compact mode"
              description="Reduce padding and spacing in tables and cards"
            />
          </div>
          <div className="mt-5 pt-5 border-t border-abyss-700/50">
            <label className="block text-xs font-medium text-mist-400 mb-2">Default landing page</label>
            <select
              value={settings.defaultView}
              onChange={(e) => handleChange('defaultView', e.target.value)}
              className={selectClass}
            >
              <option value="dashboard">Digital Risk Overview</option>
              <option value="threats">Threat Intelligence</option>
              <option value="monitoring">Monitoring</option>
            </select>
          </div>
        </Section>

        <Section
          icon={IconBell}
          title="Notifications"
          description="Choose which alerts you want to receive"
        >
          <div className="space-y-1">
            <Toggle
              checked={settings.criticalAlerts}
              onChange={(v) => handleChange('criticalAlerts', v)}
              label="Critical threat alerts"
              description="Alert immediately when a critical threat is detected"
            />
            <Toggle
              checked={settings.highRiskAlerts}
              onChange={(v) => handleChange('highRiskAlerts', v)}
              label="High-risk alerts"
              description="Alert when high-risk activity is detected"
            />
            <Toggle
              checked={settings.statusNotifications}
              onChange={(v) => handleChange('statusNotifications', v)}
              label="Source status changes"
              description="Alert when a protection source goes offline"
            />
            <Toggle
              checked={settings.weeklySummary}
              onChange={(v) => handleChange('weeklySummary', v)}
              label="Weekly summary"
              description="Receive a weekly protection summary report"
            />
          </div>
        </Section>

        <Section
          icon={IconMonitoring}
          title="Monitoring"
          description="Control how often protection data is refreshed"
        >
          <label className="block text-xs font-medium text-mist-400 mb-2">Auto-refresh interval</label>
          <select
            value={settings.refreshInterval}
            onChange={(e) => handleChange('refreshInterval', e.target.value)}
            className={selectClass}
          >
            <option value="15">Every 15 seconds</option>
            <option value="30">Every 30 seconds</option>
            <option value="60">Every 60 seconds</option>
            <option value="120">Every 2 minutes</option>
            <option value="0">Manual only</option>
          </select>
        </Section>

        <Section
          icon={IconServer}
          title="System"
          description="Platform information and data controls"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-3.5">
              <IconZap className="w-4.5 h-4.5 text-pulse-300 shrink-0" />
              <div>
                <p className="text-sm font-medium text-mist-100">AI-Powered Digital Risk Protection Platform</p>
                <p className="text-xs text-mist-500 mt-0.5">Unified protection across brand, social, and app sources</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <IconDatabase className="w-4.5 h-4.5 text-royal-300 shrink-0" />
              <div>
                <p className="text-sm font-medium text-mist-100">Live threat data</p>
                <p className="text-xs text-mist-500 mt-0.5">All metrics on this platform are computed from real detections</p>
              </div>
            </div>
            <div className="flex items-center gap-3.5">
              <IconLock className="w-4.5 h-4.5 text-emerald-300 shrink-0" />
              <div>
                <p className="text-sm font-medium text-mist-100">Secure connection</p>
                <p className="text-xs text-mist-500 mt-0.5">Protection sources communicate over encrypted channels</p>
              </div>
            </div>
          </div>
        </Section>

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pulse-500 to-royal-500 hover:from-pulse-400 hover:to-royal-400 text-sm font-semibold text-abyss-950 transition-all focus-ring shadow-lg shadow-pulse-500/20"
          >
            Save Settings
          </button>
        </div>
      </div>
    </MainLayout>
  )
}

export default Settings
