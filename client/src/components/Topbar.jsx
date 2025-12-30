import React from 'react'

export default function Topbar(){
  return (
    <header className="flex items-center justify-between p-4 border-b bg-white dark:bg-gray-800">
      <div className="flex items-center gap-4">
        <button className="p-2 rounded hover:bg-gray-100">☰</button>
        <h4 className="text-lg font-semibold">Workspace</h4>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm">Notifications</div>
        <div className="w-9 h-9 rounded-full bg-gray-300" />
      </div>
    </header>
  )
}
