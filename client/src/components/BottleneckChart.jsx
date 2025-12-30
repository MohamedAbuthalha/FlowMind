import React from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function BottleneckChart({data}){
  if(!data) return <div className="text-sm text-gray-500">Loading analytics...</div>
  const tasks = (data.topTasks||[]).map(t=>({name: t.title, score: t.score}))
  return (
    <div style={{width:'100%', height:240}}>
      <ResponsiveContainer>
        <BarChart data={tasks} layout="vertical">
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" />
          <Tooltip />
          <Bar dataKey="score" fill="#4f46e5" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
