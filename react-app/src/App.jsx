import React, {useState, useEffect} from 'react'
import Header from './components/Header'
import ModuleCard from './components/ModuleCard'
import { SYLLABUS, PROJECTS, RESOURCES, CAREERS } from './data'

const STORAGE_KEY = 'emertxe_ecep_progress_v1'

function loadProgress(){
  try{ const raw = localStorage.getItem(STORAGE_KEY); return raw? JSON.parse(raw): {} }catch(e){ return {} }
}

export default function App(){
  const [route, setRoute] = useState('landing')
  const [progress, setProgress] = useState(()=> loadProgress())

  useEffect(()=>{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  },[progress])

  const onNavigate = (r)=> setRoute(r)

  const onToggleTopic = (modId, idx, checked)=>{
    setProgress(prev=>{
      const p = {...prev}; if(!p[modId]) p[modId] = {topics:[], completed:false}
      const arr = new Set(p[modId].topics||[])
      if(checked) arr.add(idx); else arr.delete(idx)
      p[modId].topics = Array.from(arr).sort((a,b)=>a-b)
      const mod = SYLLABUS.find(m=>m.id===modId)
      p[modId].completed = mod && (p[modId].topics.length === (mod.topics?.length||0))
      return p
    })
  }

  const onMarkComplete = (modId)=>{
    setProgress(prev=>{
      const p = {...prev}; const mod = SYLLABUS.find(m=>m.id===modId)
      p[modId] = {topics: mod.topics ? mod.topics.map((_,i)=>i) : [], completed:true}
      return p
    })
  }

  const resetProgress = ()=>{
    if(!confirm('Reset local progress?')) return
    setProgress({})
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onNavigate={onNavigate} />
      <main className="container py-8">
        {route === 'landing' && (
          <section className="card">
            <h1 className="text-2xl font-bold">Embedded Systems Curriculum — Interactive</h1>
            <p className="text-slate-700 mt-2">Complete Emertxe ECEP syllabus (Modules 1–9). Progress is stored in your browser.</p>
            <div className="mt-4 flex gap-3">
              <button className="btn-primary" onClick={()=>setRoute('roadmap')}>Explore Roadmap</button>
              <button className="btn-ghost" onClick={()=>setRoute('projects')}>View Projects</button>
            </div>
          </section>
        )}

        {route === 'roadmap' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Roadmap — Syllabus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SYLLABUS.map(mod=> (
                <ModuleCard key={mod.id} mod={mod} progress={progress[mod.id]} onToggleTopic={onToggleTopic} onMarkComplete={onMarkComplete} />
              ))}
            </div>
          </section>
        )}

        {route === 'projects' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Projects</h2>
            <div className="space-y-4">
              {PROJECTS.map(p=> (
                <div key={p.id} className="card">
                  <h3 className="font-semibold">{p.title}</h3>
                  <div className="text-sm text-slate-600">Module: {p.module}</div>
                  <p className="mt-2"><strong>Problem:</strong> {p.problem}</p>
                  <p className="mt-1"><strong>Skills:</strong> {p.skills.join(', ')}</p>
                  <p className="mt-1"><strong>Hardware/Software:</strong> HW: {p.hw.join(', ')}; SW: {p.sw.join(', ')}</p>
                  <div className="mt-2"><strong>Resume bullets:</strong><ul className="list-disc ml-6">{p.resume.map((r,i)=>(<li key={i}>{r}</li>))}</ul></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {route === 'progress' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Progress Tracker</h2>
            <div className="card">
              <div className="flex items-center justify-between">
                <div className="text-slate-700">Overall progress</div>
                <div><button className="btn-ghost" onClick={resetProgress}>Reset Progress</button></div>
              </div>
              <div className="mt-4 space-y-3">
                {SYLLABUS.map(m=>{
                  const total = m.topics?.length||0
                  const done = (progress[m.id]?.topics||[]).length
                  const pct = total? Math.round((done/total)*100):0
                  return (
                    <div key={m.id}>
                      <div className="flex justify-between"><div className="font-medium">{m.title}</div><div>{pct}%</div></div>
                      <div className="w-full h-2 bg-slate-100 rounded overflow-hidden mt-1"><div className="bg-teal-400 h-2" style={{width:pct+'%'}}/></div>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        )}

        {route === 'resources' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="card">
                <h3 className="font-semibold">Free Resources</h3>
                <ul className="mt-2 list-disc ml-6 text-slate-700">{RESOURCES.free.map((r,i)=>(<li key={i}><a className="text-teal-600" href={r.link} target="_blank" rel="noreferrer">{r.name}</a></li>))}</ul>
              </div>
              <div className="card">
                <h3 className="font-semibold">Paid Resources</h3>
                <ul className="mt-2 list-disc ml-6 text-slate-700">{RESOURCES.paid.map((r,i)=>(<li key={i}><a className="text-teal-600" href={r.link} target="_blank" rel="noreferrer">{r.name}</a></li>))}</ul>
              </div>
            </div>
          </section>
        )}

        {route === 'careers' && (
          <section>
            <h2 className="text-xl font-semibold mb-4">Careers & Packages</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAREERS.map((c,i)=> (
                <div className="card" key={i}>
                  <h3 className="font-semibold">{c.role}</h3>
                  <div className="text-slate-600">Salary: {c.salary}</div>
                  <div className="mt-2"><strong>Skills:</strong> {c.skills.join(', ')}</div>
                  <div className="mt-1"><strong>Modules:</strong> {c.modules.join(', ')}</div>
                  <div className="mt-1"><strong>Certifications:</strong> {c.cert.join(', ')}</div>
                </div>
              ))}
            </div>
          </section>
        )}

      </main>
      <footer className="border-t py-4 text-center text-sm text-slate-600">Built with React + Tailwind • LocalStorage progress</footer>
    </div>
  )
}
