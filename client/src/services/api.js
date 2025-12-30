import axios from 'axios'

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api' })

API.interceptors.request.use(cfg=>{
  const token = localStorage.getItem('token')
  if(token) cfg.headers.Authorization = `Bearer ${token}`
  return cfg
})

export default {
  get: async (path)=> (await API.get(path)).data,
  post: async (path, body)=> (await API.post(path, body)).data,
  put: async (path, body)=> (await API.put(path, body)).data,
  delete: async (path)=> (await API.delete(path)).data,
}
