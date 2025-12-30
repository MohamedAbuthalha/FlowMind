import create from 'zustand'

export const useStore = create((set)=>({
  user: null,
  setUser: (u)=>set({user:u}),
  theme: 'light',
  toggleTheme: ()=>set(state=>({theme: state.theme==='light'?'dark':'light'}))
}))

export default useStore
