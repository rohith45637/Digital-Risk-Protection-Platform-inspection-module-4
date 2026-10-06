import React from 'react'

export const LoadingState = ({ message = 'Loading threats...' }: { message?: string }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-8 h-8 border-2 border-slate-700 border-t-blue-500 rounded-full animate-spin mb-4" />
      <p className="text-sm text-slate-400">{message}</p>
    </div>
  )
}
