import React from 'react'

export default function TaskCard({task}){
  const blocked = task.status === 'Blocked' || (task.dependsOn && task.dependsOn.length>0 && task.dependsOn.some(d=>d.status!=='Completed'))
  return (
    <div className="p-3 rounded-lg bg-white border shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start">
        <h5 className="font-medium">{task.title}</h5>
        <div className={`px-2 py-1 rounded text-xs ${blocked? 'bg-red-100 text-red-700':'bg-green-100 text-green-700'}`}>
          {blocked? 'Blocked' : task.status}
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-2">{task.description}</p>
      <div className="flex items-center justify-between mt-3 text-xs text-gray-500">
        <div>{task.assignee?.name || task.assignee || 'Unassigned'}</div>
        <div>Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}</div>
      </div>
    </div>
  )
}
