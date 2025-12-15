import React from 'react'

export default function ModuleCard({mod, progress, onToggleTopic, onMarkComplete}){
  const total = mod.topics?mod.topics.length:0
  const done = (progress?.topics||[]).length
  const pct = total? Math.round((done/total)*100):0

  return (
    <div className="card">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold">{mod.title}</h3>
          <div className="text-sm text-slate-600">Duration: {mod.duration||'TBD'} • Platform: {mod.platform || (mod.platforms?mod.platforms.join(', '):'N/A')}</div>
        </div>
        <div className="text-sm">
          <div className="text-slate-700">{pct}%</div>
          <div className="w-28 h-2 bg-slate-100 rounded mt-2 overflow-hidden"><div className="bg-teal-400 h-2" style={{width: pct + '%' }} /></div>
        </div>
      </div>

      <div className="mt-3">
        <div className="font-medium">Topics</div>
        <ul className="mt-2 space-y-1 text-sm text-slate-700">
          {mod.topics.map((t, i)=> (
            <li key={i} className="flex items-center gap-3">
              <input type="checkbox" checked={(progress?.topics||[]).includes(i)} onChange={(e)=>onToggleTopic(mod.id,i,e.target.checked)} />
              <div>{t}</div>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 text-sm text-slate-700">
        <div><strong>Beginner:</strong> {mod.beginner}</div>
        <div className="mt-2"><strong>Advanced:</strong> {mod.advanced}</div>
        <div className="mt-2"><strong>Mini Project:</strong> {mod.miniProject.title} — {mod.miniProject.description}</div>
        <div className="mt-2"><strong>Major Project:</strong> {mod.majorProject.title} — {mod.majorProject.description}</div>
        <div className="mt-2"><strong>Tools:</strong> {mod.tools?.join(', ')}</div>
      </div>

      <div className="mt-4 flex gap-3">
        <button className="btn-primary" onClick={()=>onMarkComplete(mod.id)}>Mark Complete</button>
        <button className="btn-ghost" onClick={()=>alert('Resources: ' + ((mod.resources?.free?.map(r=>r.name)||[]).join(', ')))}>View Resources</button>
      </div>
    </div>
  )
}
