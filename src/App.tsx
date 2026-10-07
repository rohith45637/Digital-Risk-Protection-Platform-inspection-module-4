import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThreatProvider } from './ui/layout/ThreatProvider'
import Dashboard from './pages/Dashboard'
import ThreatsList from './pages/ThreatsList'
import RiskAnalysis from './pages/RiskAnalysis'
import Monitoring from './pages/Monitoring'
import Settings from './pages/Settings'
import Brand from './pages/Brand'
import BrandAssets from './pages/BrandAssets'
import Social from './pages/Social'
import SocialThreats from './pages/SocialThreats'
import SocialAccounts from './pages/SocialAccounts'
import Apps from './pages/Apps'
import AppsThreats from './pages/AppsThreats'
import Reports from './pages/Reports'
import WebsiteScanner from './pages/WebsiteScanner'
import AppScanner from './pages/AppScanner'

function App() {
  return (
    <BrowserRouter>
      <ThreatProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/brand" element={<Brand />} />
          <Route path="/brand/assets" element={<BrandAssets />} />
          <Route path="/social" element={<Social />} />
          <Route path="/social/threats" element={<SocialThreats />} />
          <Route path="/social/accounts" element={<SocialAccounts />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/apps/threats" element={<AppsThreats />} />
          <Route path="/website-scanner" element={<WebsiteScanner />} />
          <Route path="/app-scanner" element={<AppScanner />} />
          <Route path="/threats" element={<ThreatsList />} />
          <Route path="/risk" element={<RiskAnalysis />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </ThreatProvider>
    </BrowserRouter>
  )
}

export default App
