import React, { useState, ReactNode } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'

const MainLayout = ({ children }: { children: ReactNode }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-abyss-950 text-mist-200 font-sans">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-[-10%] w-[560px] h-[560px] rounded-full bg-royal-600/[0.07] blur-[120px]" />
        <div className="absolute top-1/3 left-[-12%] w-[480px] h-[480px] rounded-full bg-pulse-500/[0.05] blur-[120px]" />
        <div className="absolute bottom-[-20%] left-1/3 w-[520px] h-[520px] rounded-full bg-royal-500/[0.05] blur-[130px]" />
      </div>

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="relative lg:pl-[268px] flex flex-col min-h-screen">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  )
}

export default MainLayout
