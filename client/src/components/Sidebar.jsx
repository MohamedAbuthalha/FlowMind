import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r p-4 min-h-screen">
      <div className="mb-8">
        <h3 className="font-bold text-xl">FlowMind</h3>
        <p className="text-sm text-gray-500">Smart Task Dependency Manager</p>
      </div>
      <nav className="space-y-2">
        <Link to="#" className="block p-2 rounded hover:bg-gray-100">Board</Link>
        <Link to="#" className="block p-2 rounded hover:bg-gray-100">Analytics</Link>
        <Link to="#" className="block p-2 rounded hover:bg-gray-100">Settings</Link>
      </nav>
    </aside>
  )
}
