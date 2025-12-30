import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div className="relative overflow-hidden">
      <section className="h-screen flex items-center justify-center bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl text-center px-6">
          <motion.h1 className="text-5xl font-extrabold mb-4" initial={{y:20, opacity:0}} animate={{y:0, opacity:1}} transition={{delay:0.1}}>
            FlowMind — Make Dependencies Visible
          </motion.h1>
          <motion.p className="text-lg text-gray-600 dark:text-gray-300 mb-6" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}>
            Visualize task dependencies, detect bottlenecks and unblock teams.
          </motion.p>
          <div className="space-x-3">
            <Link to="/register" className="px-6 py-3 rounded-lg bg-brand-500 text-white shadow hover:scale-105 transition">Get started</Link>
            <Link to="/dashboard" className="px-6 py-3 rounded-lg border">Live demo</Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6">
          {[{
            title: 'Dependency-first planning',
            desc: 'Define direct and transitive dependencies between tasks.'
          },{
            title: 'Bottleneck analyzer',
            desc: 'Detect tasks slowing the team with a Block Impact Score.'
          },{
            title: 'Smart notifications',
            desc: 'Automatic alerts when dependencies block or resolve.'
          }].map((c,i) => (
            <motion.div key={i} className="p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-lg" whileHover={{y:-6}}>
              <h3 className="font-semibold mb-2">{c.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
