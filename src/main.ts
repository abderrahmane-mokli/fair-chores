import { allocate, shuffle } from './allocation'
import { nameErrors, updateNames } from './household'
import './style.css'

type State = { names: string[]; chores: string[]; ranks: number[][]; numbers: number[]; rankNames: string[]; step: 'names' | 'chores' | 'pass' | 'rank' | 'results'; person: number }
const key = 'fair-chores-v1'
const initial = (): State => ({ names: ['', ''], chores: [], ranks: [], numbers: [], rankNames: [], step: 'names', person: 0 })
function valid(s: State): boolean {
  if (!s || !Array.isArray(s.names) || s.names.length < 2 || s.names.length > 4 || !s.names.every(x => typeof x === 'string')) return false
  if (!Array.isArray(s.chores) || s.chores.length > 30 || !s.chores.every(x => typeof x === 'string' && x.trim())) return false
  if (!Array.isArray(s.ranks) || !Array.isArray(s.numbers) || !Number.isInteger(s.person) || s.person < 0 || s.person >= s.names.length) return false
  if (!Array.isArray(s.rankNames) || !s.rankNames.every(x => typeof x === 'string')) return false
  if (s.step === 'names' || s.step === 'chores') return true
  return ['pass', 'rank', 'results'].includes(s.step) && s.chores.length > 0 && s.names.every(x => x.trim()) &&
    s.rankNames.length === s.names.length && s.rankNames.every((name, i) => name === s.names[i]) &&
    s.ranks.length === s.names.length && s.ranks.every(r => Array.isArray(r) && r.length === s.chores.length && new Set(r).size === r.length && r.every(i => Number.isInteger(i) && i >= 0 && i < s.chores.length)) &&
    (s.step !== 'results' || (s.numbers.length === s.names.length && new Set(s.numbers).size === s.names.length && s.numbers.every(i => Number.isInteger(i) && i >= 1 && i <= s.names.length)))
}
function load(): State {
  try {
    const s = JSON.parse(localStorage.getItem(key) || 'null')
    // Older drafts have no reliable record of who ranked them.
    if (s && s.rankNames === undefined && Array.isArray(s.names)) {
      if (['pass', 'rank', 'results'].includes(s.step)) s.rankNames = [...s.names]
      else { s.rankNames = []; s.ranks = []; s.numbers = [] }
    }
    return valid(s) ? s : initial()
  } catch { return initial() }
}
let state = load()
let nameDraft = [...state.names]
// Reloading must never expose a private ranking.
if (state.step === 'rank') state.step = 'pass'
const app = document.querySelector<HTMLDivElement>('#app')!
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!))
function save() { try { localStorage.setItem(key, JSON.stringify(state)) } catch { alert('Storage is unavailable. Your changes will last only until this page closes.') } }
function go(step: State['step']) {
  if (step === 'names') nameDraft = [...state.names]
  state.step = step; save(); render(); window.scrollTo(0, 0)
}
const button = (label: string, id: string, secondary = false) => `<button type="button" id="${id}" class="${secondary ? 'secondary' : ''}">${label}</button>`
function on(id: string, fn: () => void) { document.getElementById(id)?.addEventListener('click', fn) }
const art = `<svg viewBox="0 0 340 270" role="img" aria-label="Illustration of a tidy home with a checklist and potted plant" xmlns="http://www.w3.org/2000/svg">
  <ellipse cx="172" cy="244" rx="146" ry="13" fill="#174637"/>
  <circle cx="171" cy="115" r="96" fill="#39755b"/>
  <circle cx="171" cy="115" r="80" fill="none" stroke="#639176" stroke-width="1" stroke-dasharray="3 5"/>
  <path d="M51 130 111 78 170 130V222H51Z" fill="#e9b86e" stroke="#163f31" stroke-width="3" stroke-linejoin="round"/>
  <path d="m39 131 72-65 72 65-10 10-62-55-62 55Z" fill="#e78c69" stroke="#163f31" stroke-width="3" stroke-linejoin="round"/>
  <path d="M71 111V85h17v12" fill="#e78c69" stroke="#163f31" stroke-width="3"/>
  <rect x="67" y="151" width="29" height="32" rx="3" fill="#f8e8bf" stroke="#163f31" stroke-width="3"/>
  <path d="M81.5 152v30M68 167h27" stroke="#163f31" stroke-width="2"/>
  <path d="M112 222v-48a14 14 0 0 1 28 0v48" fill="#b66c49" stroke="#163f31" stroke-width="3"/>
  <circle cx="134" cy="194" r="2.5" fill="#f8e8bf"/>
  <g transform="rotate(8 210 155)">
    <rect x="151" y="65" width="113" height="159" rx="12" fill="#c68e62" stroke="#163f31" stroke-width="3"/>
    <rect x="157" y="71" width="101" height="146" rx="7" fill="#fff1d6"/>
    <rect x="182" y="59" width="48" height="20" rx="6" fill="#e9b86e" stroke="#163f31" stroke-width="3"/>
    <g stroke="#347358" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none">
      <path d="m169 105 4 4 8-10m-12 34 4 4 8-10m-12 34 4 4 8-10"/>
      <path d="M190 104h48m-48 28h39m-39 28h45" stroke="#9caa8e"/>
    </g>
    <rect x="168" y="184" width="13" height="13" rx="3" fill="none" stroke="#9caa8e" stroke-width="2"/>
    <path d="M190 190h32" stroke="#9caa8e" stroke-width="3" stroke-linecap="round"/>
  </g>
  <g stroke="#163f31" stroke-width="3" stroke-linejoin="round">
    <path d="M282 209v-54" fill="none"/>
    <path d="M281 183q-26-2-28-25 24 0 28 25Z" fill="#85b383"/>
    <path d="M283 170q-5-26 18-37 6 24-18 37Z" fill="#a4c790"/>
    <path d="M282 194q3-23 29-25-1 24-29 25Z" fill="#85b383"/>
    <path d="m264 201 7 35h25l7-35Z" fill="#e78c69"/>
    <rect x="261" y="197" width="45" height="9" rx="3" fill="#f1a383"/>
  </g>
  <g fill="#f0c67e"><path d="m47 56 3 9 9 3-9 3-3 9-3-9-9-3 9-3Z"/><path d="m290 79 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/></g>
</svg>`
function render() {
  const stage = state.step === 'names' ? 0 : state.step === 'chores' ? 1 : state.step === 'results' ? 3 : 2
  const header = `<header><div class="brand"><span class="mark" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="m5 15 11-9 11 9v12H5Z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/><path d="m11 19 4 4 7-9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></span> Fair Chores</div><div class="local"><span></span> Saved on this device</div></header>`
  const steps = `<nav class="steps" aria-label="Allocation progress">${['Household','Chores','Ranking','Results'].map((label, i) => `<div class="${i === stage ? 'current' : i < stage ? 'complete' : ''}" ${i === stage ? 'aria-current="step"' : ''}><b>${i < stage ? '✓' : i + 1}</b><span>${label}</span></div>`).join('')}</nav>`
  const sidebar = `<aside class="intro ${stage ? 'later' : ''}"><div class="introText"><div class="kicker"><i></i> HOME PLANNER</div><h2>A little fairness goes a long way.</h2><p>Share the chores using everyone’s preferences. One device, one happier household.</p></div><div class="art">${art}</div><div class="introFoot"><span>✳</span> Simple weekly planning</div></aside>`
  let body = ''
  if (state.step === 'names') {
    body = `<p class="eyebrow">STEP 01 · HOUSEHOLD</p><h1>Who shares the chores?</h1><p>Start with the people in your household. Add 2–4 names.</p>
      <form id="namesForm" novalidate><div id="fields">${nameDraft.map((n, i) => `<label>Person ${i + 1}<input required maxlength="50" value="${esc(n)}" autocomplete="off" aria-describedby="name-error-${i}"></label><p class="fieldError" id="name-error-${i}" role="alert"></p>`).join('')}</div>
      <div class="formActions">${nameDraft.length < 4 ? button('+ Add person', 'add', true) : ''} ${nameDraft.length > 2 ? button('Remove last', 'remove', true) : ''}</div>
      <button class="next">Continue →</button></form>`
  } else if (state.step === 'chores') {
    body = `<p class="eyebrow">STEP 02 · CHORES</p><h1>What needs doing?</h1><p>Enter one chore per line, up to 30. Repeat a chore if it needs doing twice.</p>
      <form id="choresForm"><label>Chores<textarea id="chores" rows="9" required placeholder="Wash dishes&#10;Vacuum floor">${esc(state.chores.join('\n'))}</textarea></label>
      <p id="error" role="alert"></p>${button('← Names', 'back', true)} <button class="next">Start ranking →</button></form>`
  } else if (state.step === 'pass') {
    body = `<div class="passIcon">↔</div><p class="eyebrow">STEP 03 · RANKING · ${state.person + 1} OF ${state.names.length}</p>
      <h1>Pass the device to ${esc(state.names[state.person])}</h1><p>Everyone else should look away while this person ranks the chores.</p>
      <p>Anyone using this device may be able to view saved rankings.</p>
      ${button('I’m ready →', 'ready')}`
  } else if (state.step === 'rank') {
    body = `<p class="eyebrow">STEP 03 · RANKING · ${state.person + 1} OF ${state.names.length}</p><h1>${esc(state.names[state.person])}’s ranking</h1>
      <p>Put the most disliked chore first and the least disliked last. Drag the handle or use the arrows.</p>
      <ol id="ranking">${state.ranks[state.person].map((c, i) => `<li data-index="${i}"><button class="handle" aria-label="Drag chore ${i + 1}">⠿</button><span>${esc(state.chores[c])}</span><button data-move="-1" aria-label="Move up" ${i === 0 ? 'disabled' : ''}>↑</button><button data-move="1" aria-label="Move down" ${i === state.chores.length - 1 ? 'disabled' : ''}>↓</button></li>`).join('')}</ol>
      ${button('Done →', 'done')}`
  } else {
    const result = allocate(state.ranks, state.numbers)
    body = `<p class="eyebrow">STEP 04 · RESULTS</p><h1>Your weekly chores</h1><p>Assigned using everyone’s rankings and randomly drawn numbers.</p>
      <div class="piles">${result.piles.map((pile, i) => `<section><small>NUMBER ${state.numbers[i]}</small><h2>${esc(state.names[i])}</h2><ul>${pile.map(c => `<li>${esc(state.chores[c])}</li>`).join('') || '<li>No chores this week</li>'}</ul></section>`).join('')}</div>
      <h2>Picking order</h2><ol class="turns">${result.turns.map(t => `<li><strong>${esc(state.names[t.person])}</strong> · ${esc(state.chores[t.chore])}</li>`).join('')}</ol>
      <details><summary>What does the fairness guarantee mean?</summary><p>Imagine dividing all chores into ${state.names.length} piles using one person’s effort values. Their fair share is the smallest possible value of the heaviest pile. In the worst case, their assigned effort is at most ${({2:'4/3',3:'7/5',4:'49/34'} as Record<number,string>)[state.names.length]} times that share, assuming equal responsibility and additive effort. People may still feel differently about the outcome.</p>
      <p>Source: Lin, Sun, Wu, “Optimal Picking Sequences for Chores”, arXiv:2612.41215 (preprint).</p></details>
      ${button('New week →', 'week')} ${button('Edit household', 'edit', true)}`
  }
  app.innerHTML = `${header}<div class="workspace">${sidebar}<main>${steps}<div class="content">${body}</div></main></div><footer>Fair Chores <span>·</span> Your data stays on this device</footer>`
  bind()
}
function bind() {
  const fields = [...document.querySelectorAll<HTMLInputElement>('#fields input')]
  const names = () => fields.map(e => e.value)
  fields.forEach((field, i) => field.addEventListener('input', () => {
    field.removeAttribute('aria-invalid')
    document.getElementById(`name-error-${i}`)!.textContent = ''
  }))
  on('add', () => { nameDraft = [...names(), '']; render(); document.querySelector<HTMLInputElement>('#fields label:last-of-type input')?.focus() })
  on('remove', () => { nameDraft = names().slice(0, -1); render() })
  document.getElementById('namesForm')?.addEventListener('submit', e => {
    e.preventDefault()
    const values = names()
    const errors = nameErrors(values)
    errors.forEach((error, i) => {
      document.getElementById(`name-error-${i}`)!.textContent = error
      if (error) fields[i].setAttribute('aria-invalid', 'true')
      else fields[i].removeAttribute('aria-invalid')
    })
    const first = errors.findIndex(Boolean)
    if (first !== -1) { fields[first].focus(); return }
    state = updateNames(state, values)
    state.person = 0
    go('chores')
  })
  on('back', () => go('names'))
  document.getElementById('choresForm')?.addEventListener('submit', e => {
    e.preventDefault()
    const chores = (document.querySelector<HTMLTextAreaElement>('#chores')!.value).split('\n').map(s => s.trim()).filter(Boolean)
    if (!chores.length || chores.length > 30) { document.querySelector('#error')!.textContent = 'Enter between 1 and 30 chores.'; return }
    if (JSON.stringify(chores) !== JSON.stringify(state.chores) || state.ranks.length !== state.names.length) {
      state.ranks = state.names.map(() => chores.map((_, i) => i))
    }
    state.rankNames = [...state.names]
    state.chores = chores; state.person = 0; state.numbers = []; go('pass')
  })
  on('ready', () => go('rank'))
  function move(from: number, to: number) {
    const rank = state.ranks[state.person]
    if (to < 0 || to >= rank.length || from === to) return
    rank.splice(to, 0, rank.splice(from, 1)[0]); save(); render()
  }
  document.querySelectorAll<HTMLButtonElement>('[data-move]').forEach(b => b.onclick = () => {
    const i = Number(b.closest('li')!.dataset.index)
    move(i, i + Number(b.dataset.move))
    document.querySelectorAll<HTMLElement>('#ranking li')[i + Number(b.dataset.move)]?.querySelector<HTMLButtonElement>('[data-move]')?.focus()
  })
  document.querySelectorAll<HTMLButtonElement>('.handle').forEach(b => {
    b.onpointerdown = e => { b.setPointerCapture(e.pointerId); b.dataset.drag = '1' }
    b.onpointerup = e => {
      if (!b.dataset.drag) return
      delete b.dataset.drag
      const target = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('#ranking li')
      if (target) move(Number(b.closest('li')!.dataset.index), Number(target.dataset.index))
    }
    b.onpointercancel = () => { delete b.dataset.drag }
  })
  on('done', () => {
    if (state.person + 1 < state.names.length) { state.person++; go('pass') }
    else { state.numbers = shuffle(state.names.map((_, i) => i + 1)); go('results') }
  })
  on('week', () => { state.person = 0; go('pass') })
  on('edit', () => go('names'))
}
render()
