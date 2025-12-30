import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

export default function Register(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      await api.post('/auth/register',{name,email,password})
      nav('/login')
    }catch(err){
      alert('Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={submit} className="w-full max-w-md p-8 rounded-xl bg-white dark:bg-gray-800 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
        <label className="block mb-2 text-sm">Name</label>
        <input className="w-full p-2 rounded mb-4 border" value={name} onChange={e=>setName(e.target.value)} />
        <label className="block mb-2 text-sm">Email</label>
        <input className="w-full p-2 rounded mb-4 border" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="block mb-2 text-sm">Password</label>
        <input type="password" className="w-full p-2 rounded mb-6 border" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="w-full py-2 rounded bg-brand-500 text-white">Create account</button>
      </form>
    </div>
  )
}
