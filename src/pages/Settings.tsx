import React, { useState } from 'react'
import MainLayout from '../ui/layout/MainLayout'

interface SettingsState {
  refreshInterval: string
  defaultView: string
  showResolved: boolean
  showDismissed: boolean
  compactMode: boolean
}

const Settings = () => {
  const [settings, setSettings] = useState<SettingsState>({
    refreshInterval: '30',
    defaultView: 'dashboard',
    showResolved: true,
    showDismissed: false,
    compactMode: false,
  })
  const [saved, setSaved] = useState(false)

  const handleChange = (key: keyof SettingsState, value: string | boolean) => {
    setSettings(prev => ({ ...prev, [key]: value }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <MainLayout title="Settings" subtitle="Dashboard Preferences">
      <div className="space-y-6">
        {saved && (
          <div className="bg-green-900/20 border border-green-800 rounded-lg p-3 text-sm text-green-400">
            Settings saved successfully.
          </div>
        )}

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-sm font-medium text-white mb-4">Data Refresh</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Auto-refresh interval (seconds)</label>
              <select
                value={settings.refreshInterval}
                onChange={(e) => handleChange('refreshInterval', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="15">15 seconds</option>
                <option value="30">30 seconds</option>
                <option value="60">60 seconds</option>
                <option value="120">2 minutes</option>
                <option value="0">Manual only</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-sm font-medium text-white mb-4">Default View</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Default landing page</label>
              <select
                value={settings.defaultView}
                onChange={(e) => handleChange('defaultView', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="dashboard">Dashboard</option>
                <option value="threats">Threats List</option>
                <option value="monitoring">Monitoring</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-lg p-6">
          <h3 className="text-sm font-medium text-white mb-4">Display Options</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.showResolved}
                onChange={(e) => handleChange('showResolved', e.target.checked)}
                className="w-4 h-4 rounded bg-slate-800 border border-slate-700 text-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <div>
                <p className="text-sm text-white">Show resolved threats</p>
                <p className="text-xs text-slate-400">Display resolved threats in lists and tables</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.showDismissed}
                onChange={(e) => handleChange('showDismissed', e.target.checked)}
                className="w-4 h-4 rounded bg-slate-800 border border-slate-700 text-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <div>
                <p className="text-sm text-white">Show dismissed threats</p>
                <p className="text-xs text-slate-400">Display dismissed threats in lists and tables</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.compactMode}
                onChange={(e) => handleChange('compactMode', e.target.checked)}
                className="w-4 h-4 rounded bg-slate-800 border border-slate-700 text-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <div>
                <p className="text-sm text-white">Compact mode</p>
                <p className="text-xs text-slate-400">Reduce padding and spacing in tables and cards</p>
              </div>
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-md transition-colors"
          >
            Save Settings
          </button>
        </div>
      </div>
    </MainLayout>
  )
}

export default Settings
