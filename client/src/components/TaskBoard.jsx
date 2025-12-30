import React from 'react'
import TaskCard from './TaskCard'

export default function TaskBoard({tasks=[], setTasks}){
  // Simple board showing tasks in a flow with dependency lines drawn via SVG
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h3 className="font-semibold mb-4">Task Flow Board</h3>
      <div className="relative">
        <div className="grid grid-cols-3 gap-6">
          {['Blocked','In Progress','Completed'].map((status, idx) => (
            <div key={status} className="p-4 bg-gray-50 rounded-lg min-h-[300px]">
              <h4 className="font-medium mb-3">{status}</h4>
              <div className="space-y-3">
                {tasks.filter(t=>t.status===status).map(t=> (
                  <TaskCard key={t._id || t.id} task={t} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
