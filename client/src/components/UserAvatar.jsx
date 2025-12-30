// Component to display user avatar and name
import React from 'react'

export default function UserAvatar({ user }) {
  const initials = user?.name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase() || 'U'

  return (
    <div className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-sm font-semibold">
        {initials}
      </div>
      <span className="text-sm font-medium">{user?.name || 'User'}</span>
    </div>
  )
}
