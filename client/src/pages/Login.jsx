import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../services/api'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      const res = await api.post('/auth/login',{email,password})
      localStorage.setItem('token', res.token || res.data.token)
      nav('/dashboard')
    }catch(err){
      alert('Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="w-full max-w-md p-8 rounded-xl bg-white dark:bg-gray-800 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Sign in to FlowMind</h2>
        <label className="block mb-2 text-sm">Email</label>
        <input className="w-full p-2 rounded mb-4 border" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="block mb-2 text-sm">Password</label>
        <input type="password" className="w-full p-2 rounded mb-6 border" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full py-2 rounded bg-brand-500 text-white">Sign in</button>
        <p className="mt-4 text-sm">New? <Link to="/register" className="text-blue-600">Create account</Link></p>
      </form>
    </div>
  )
}
