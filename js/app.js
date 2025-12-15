/* app.js - Renders syllabus, handles localStorage progress and page interactions */
// Helper: query selector
const $ = (s, el=document) => el.querySelector(s);
const $$ = (s, el=document) => Array.from(el.querySelectorAll(s));

// LocalStorage key
const STORAGE_KEY = 'emertxe_ecep_progress_v1';

function loadProgress(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){return {}}}

function saveProgress(p){ localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }

let progress = loadProgress();

// Navigation (hash based)
function showPanel(id){
  $$('.panel').forEach(p=>p.classList.remove('active'));
  const el = document.getElementById(id);
  if(el) el.classList.add('active');
}

window.addEventListener('hashchange', ()=>{
  const id = location.hash ? location.hash.replace('#','') : 'landing';
  showPanel(id);
});

document.addEventListener('click', (e)=>{
  const a = e.target.closest('[data-route]');
  if(a){
    e.preventDefault();
    const href = a.getAttribute('href')||'#landing';
    location.hash = href.replace('#','');
  }
});

// Render modules
function renderModules(){
  const container = document.getElementById('modules-container');
  container.innerHTML = '';
  SYLLABUS.forEach(mod=>{
    const div = document.createElement('div'); div.className='module';
    const modId = mod.id;

    const completed = progress[modId] && progress[modId].completed;

    div.innerHTML = `
      <h3>${mod.title}</h3>
      <div class="meta">Duration: ${mod.duration || 'TBD'} • Platform: ${mod.platform || (mod.platforms?mod.platforms.join(', '):'N/A')}</div>
      <div class="section">
        <strong class="section-title">Objectives</strong>
        <ul class="topic-list">${(mod.objectives||[]).map(o=>`<li>${o}</li>`).join('')}</ul>
      </div>
      <div class="section">
        <strong class="section-title">Topics</strong>
        <div class="topics">
          <ul class="topic-list">
            ${mod.topics.map((t,ti)=>`<li><label><input type="checkbox" class="topic-checkbox" data-mod="${modId}" data-i="${ti}" ${isTopicChecked(modId,ti)?'checked':''}/> <span>${t}</span></label></li>`).join('')}
          </ul>
        </div>
      </div>
      <div class="section">
        <strong class="section-title">Beginner Explanation</strong>
        <div class="note">${escapeHtml(mod.beginner||'')}</div>
      </div>
      <div class="section">
        <strong class="section-title">Advanced Add-ons</strong>
        <div class="note">${escapeHtml(mod.advanced||'')}</div>
      </div>
      <div class="section">
        <strong class="section-title">Mini Project</strong>
        <div class="mini"> <strong>${mod.miniProject.title}</strong><div>${escapeHtml(mod.miniProject.description)}</div></div>
      </div>
      <div class="section">
        <strong class="section-title">Major Project</strong>
        <div class="major"> <strong>${mod.majorProject.title}</strong><div>${escapeHtml(mod.majorProject.description)}</div></div>
      </div>
      <div class="section">
        <strong class="section-title">Tools</strong>
        <div class="note">${(mod.tools||[]).join(', ')}</div>
      </div>
      <div class="section">
        <strong class="section-title">Learning Resources</strong>
        <div class="note">Free: ${(mod.resources && mod.resources.free? mod.resources.free.map(r=>`<a href="${r.link}" target="_blank">${r.name}</a>`).join(', '):'N/A')} <br/> Paid: ${(mod.resources && mod.resources.paid?mod.resources.paid.map(r=>`<a href="${r.link}" target="_blank">${r.name}</a>`).join(', '):'N/A')}</div>
      </div>
      <div class="controls">
        <div class="pill">Progress: <span class="mod-percent">${modulePercent(modId)}%</span></div>
        <button class="btn mark-complete" data-mod="${modId}">${completed? 'Completed' : 'Mark Complete'}</button>
      </div>
    `;

    container.appendChild(div);
  });
}

function escapeHtml(s){ if(!s) return ''; return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

function isTopicChecked(modId, index){
  return progress[modId] && progress[modId].topics && progress[modId].topics.includes(index);
}

function toggleTopic(modId, idx, checked){
  if(!progress[modId]) progress[modId] = {topics:[], completed:false};
  const arr = progress[modId].topics || [];
  const i = arr.indexOf(idx);
  if(checked && i===-1) arr.push(idx);
  if(!checked && i>-1) arr.splice(i,1);
  progress[modId].topics = arr;
  // If all topics checked mark completed
  const mod = SYLLABUS.find(m=>m.id===modId);
  if(mod && arr.length === (mod.topics?mod.topics.length:0)) progress[modId].completed = true;
  else progress[modId].completed = false;
  saveProgress(progress);
  updateUI();
}

function modulePercent(modId){
  const mod = SYLLABUS.find(m=>m.id===modId);
  if(!mod) return 0;
  const total = mod.topics?mod.topics.length:0;
  const done = progress[modId] && progress[modId].topics?progress[modId].topics.length:0;
  return total===0?0:Math.round((done/total)*100);
}

// Event delegation for module interactions
document.addEventListener('change', (e)=>{
  if(e.target.matches('.topic-checkbox')){
    const mod = e.target.dataset.mod;
    const idx = Number(e.target.dataset.i);
    toggleTopic(mod, idx, e.target.checked);
  }
});

document.addEventListener('click', (e)=>{
  if(e.target.matches('.mark-complete')){
    const modId = e.target.dataset.mod;
    markModuleComplete(modId);
  }
});

function markModuleComplete(modId){
  const mod = SYLLABUS.find(m=>m.id===modId);
  if(!mod) return;
  if(!progress[modId]) progress[modId] = {topics:[], completed:false};
  // mark all topic indices
  progress[modId].topics = mod.topics ? mod.topics.map((_,i)=>i) : [];
  progress[modId].completed = true;
  saveProgress(progress);
  renderModules();
  updateUI();
}

function updateUI(){
  // update module percents
  $$('.module').forEach(mEl=>{
    const title = mEl.querySelector('h3').textContent;
    const mod = SYLLABUS.find(x=>x.title===title);
    if(!mod) return;
    const pct = modulePercent(mod.id);
    const pEl = mEl.querySelector('.mod-percent'); if(pEl) pEl.textContent = pct+"%";
    const btn = mEl.querySelector('.mark-complete'); if(btn) btn.textContent = (progress[mod.id] && progress[mod.id].completed)?'Completed':'Mark Complete';
    // update checkboxes in case rendered earlier
    $$('.topic-checkbox', mEl).forEach(cb=>{
      const idx = Number(cb.dataset.i);
      cb.checked = isTopicChecked(mod.id, idx);
    });
  });
  renderProgressOverview();
}

function renderProgressOverview(){
  const totalModules = SYLLABUS.length;
  let completedCount = 0;
  const container = document.getElementById('per-module-progress');
  container.innerHTML = '';
  SYLLABUS.forEach(m=>{
    const pct = modulePercent(m.id);
    if(progress[m.id] && progress[m.id].completed) completedCount++;
    const el = document.createElement('div'); el.className='module-progress';
    el.innerHTML = `<div style="display:flex;justify-content:space-between"><div><strong>${m.title}</strong></div><div>${pct}%</div></div><div class="progress-bar"><div class="fill" style="width:${pct}%"></div></div>`;
    container.appendChild(el);
  });
  const overallPct = Math.round((completedCount/totalModules)*100);
  $('#overall-bar').style.width = overallPct + '%';
  $('#overall-percent').textContent = overallPct + '%';
}

// Projects page
function renderProjects(){
  const c = document.getElementById('projects-container'); c.innerHTML = '';
  PROJECTS.forEach(p=>{
    const el = document.createElement('div'); el.className='project';
    el.innerHTML = `<h4>${p.title}</h4>
      <div class="note"><strong>Module:</strong> ${p.module}</div>
      <p><strong>Problem Statement:</strong> ${p.problem}</p>
      <p><strong>Skills Gained:</strong> ${p.skills.join(', ')}</p>
      <p><strong>Hardware/Software:</strong> HW: ${p.hw.join(', ')}; SW: ${p.sw.join(', ')}</p>
      <p><strong>Resume bullets:</strong><ul>${p.resume.map(r=>`<li>${r}</li>`).join('')}</ul></p>`;
    c.appendChild(el);
  });
}

// Resources and Careers
function renderResources(){
  const c = document.getElementById('resources-container'); c.innerHTML = '';
  const free = document.createElement('div'); free.className='resource';
  free.innerHTML = `<h4>Free Resources</h4><ul>${RESOURCES.free.map(r=>`<li><a href="${r.link}" target="_blank">${r.name}</a></li>`).join('')}</ul>`;
  const paid = document.createElement('div'); paid.className='resource';
  paid.innerHTML = `<h4>Paid Resources</h4><ul>${RESOURCES.paid.map(r=>`<li><a href="${r.link}" target="_blank">${r.name}</a></li>`).join('')}</ul>`;
  c.appendChild(free); c.appendChild(paid);
}

function renderCareers(){
  const c = document.getElementById('careers-container'); c.innerHTML = '';
  CAREERS.forEach(role=>{
    const el = document.createElement('div'); el.className='career';
    el.innerHTML = `<h4>${role.role}</h4>
      <div class="note"><strong>Salary (India):</strong> ${role.salary}</div>
      <p><strong>Required Skills:</strong> ${role.skills.join(', ')}</p>
      <p><strong>Mapped Modules:</strong> ${role.modules.join(', ')}</p>
      <p><strong>Certifications:</strong> ${role.cert.join(', ')}</p>`;
    c.appendChild(el);
  });
}

// Reset progress
$('#reset-progress').addEventListener('click', ()=>{
  if(!confirm('Reset all local progress?')) return;
  progress = {};
  saveProgress(progress);
  renderModules();
  updateUI();
});

// initial render
function init(){
  renderModules();
  renderProjects();
  renderResources();
  renderCareers();
  updateUI();
  // ensure route
  const id = location.hash ? location.hash.replace('#','') : 'landing';
  showPanel(id);
}

init();

// Personalization: set greeting (default Surya) and allow future personalization via localStorage
function setGreeting(){
  const name = localStorage.getItem('emertxe_user_name') || 'Surya';
  const el = document.getElementById('user-greeting');
  const hero = document.getElementById('hero-greeting');
  if(el) el.textContent = `Welcome, ${name}`;
  if(hero) hero.textContent = `Welcome, ${name}`;
}

setGreeting();
