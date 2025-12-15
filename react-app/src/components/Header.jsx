import React, {useState, useEffect} from 'react'

export default function Header({onNavigate}){
  const [name, setName] = useState(()=> localStorage.getItem('emertxe_user_name') || 'Surya')
  const [editing, setEditing] = useState(false)

  useEffect(()=>{
    localStorage.setItem('emertxe_user_name', name)
  },[name])

  return (
    <header className="bg-white border-b">
      <div className="container flex items-center justify-between py-4">
        <div className="flex items-center gap-4">
          <div className="avatar">{name.charAt(0).toUpperCase()}</div>
          <div>
            <div className="text-slate-900 font-semibold">Emertxe ECEP — Interactive</div>
            <div className="text-sm text-slate-600">Welcome, <span className="font-medium">{name}</span></div>
          </div>
        </div>

        <nav className="flex items-center gap-3">
          <button className="text-slate-700" onClick={()=>onNavigate('landing')}>Home</button>
          <button className="text-slate-700" onClick={()=>onNavigate('roadmap')}>Roadmap</button>
          <button className="text-slate-700" onClick={()=>onNavigate('projects')}>Projects</button>
          <button className="text-slate-700" onClick={()=>onNavigate('progress')}>Progress</button>
          <button className="text-slate-700" onClick={()=>onNavigate('resources')}>Resources</button>
          <button className="text-slate-700" onClick={()=>onNavigate('careers')}>Careers</button>
        </nav>
      </div>
    </header>
  )
}
