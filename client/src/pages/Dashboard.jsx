import React, {useEffect, useState} from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import TaskBoard from '../components/TaskBoard'
import BottleneckChart from '../components/BottleneckChart'
import api from '../services/api'

export default function Dashboard(){
  const [tasks,setTasks] = useState([])
  const [analytics,setAnalytics] = useState(null)

  useEffect(()=>{
    async function load(){
      try{
        const t = await api.get('/tasks')
        setTasks(t)
        const a = await api.get('/tasks/bottlenecks')
        setAnalytics(a)
      }catch(e){console.error(e)}
    }
    load()
  },[])

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6">
          <div className="grid grid-cols-3 gap-6">
            <section className="col-span-2">
              <TaskBoard tasks={tasks} setTasks={setTasks} />
            </section>
            <aside className="col-span-1">
              <div className="p-4 rounded-xl bg-white shadow">
                <h4 className="font-semibold mb-3">Bottleneck Analyzer</h4>
                <BottleneckChart data={analytics} />
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  )
}
