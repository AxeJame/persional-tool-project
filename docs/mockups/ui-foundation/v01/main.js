import '@material/web/iconbutton/icon-button.js'
import '@material/web/switch/switch.js'
import { styles } from '@material/web/typography/md-typescale-styles.js'
import { projects, tasks, resources, documents, reports } from './data.js'
import './style.css'

document.adoptedStyleSheets.push(styles.styleSheet)
const hub = '/PersonalHub'
const work = hub + '/WorkManagement'
const settings = hub + '/Settings/FeaturesConfiguration'
const pages = ['Dashboard', 'Projects', 'Tasks', 'Resources', 'Documents', 'Reports']
const icons = {
  hub: 'M12 2 22 8v8l-10 6-10-6V8z M2 8l10 6 10-6 M12 14v8',
  work: 'M3 6h18v14H3z M8 6V3h8v3 M3 12h18 M10 12v2h4v-2',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  rail: 'M3 4h18v16H3z M9 4v16',
  close: 'M6 6l12 12M18 6 6 18',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  projects: 'M3 7V4h7l2 3h9v13H3z',
  tasks: 'M5 3h14v18H5z M8 12l2 2 5-5',
  reports: 'M4 20h16M7 16v-4m5 4V8m5 8V4',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',
  search: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm5 11 5 5',
}
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[name] + '"/></svg>'
const key = 'personal-hub-v01'
const media = matchMedia('(max-width: 767px)')
const systemTheme = matchMedia('(prefers-color-scheme: dark)')
let saved = {}
try { saved = JSON.parse(localStorage.getItem(key)) || {} } catch {}
const hidden = new Set(Array.isArray(saved.hidden) ? saved.hidden : [])
let dark = typeof saved.dark === 'boolean' ? saved.dark : undefined
let collapsed = false
let mobileOpen = false

function save() {
  try { localStorage.setItem(key, JSON.stringify({ dark, hidden: [...hidden] })) } catch {}
}
function applyTheme() {
  document.documentElement.dataset.theme = (dark ?? systemTheme.matches) ? 'dark' : 'light'
}
applyTheme()
systemTheme.addEventListener('change', () => {
  applyTheme()
  document.querySelector('#theme').selected = dark ?? systemTheme.matches
})

const app = document.querySelector('#app')
app.innerHTML = [
  '<a class="skip" href="#content">Skip to content</a>',
  '<div class="backdrop" hidden></div>',
  '<aside class="rail" id="rail"></aside>',
  '<div class="workspace"><header class="header">',
  '<div class="toolbar"><div class="toolbar-start">',
  '<md-icon-button id="rail-toggle" aria-controls="rail">' + icon('rail') + '</md-icon-button>',
  '<span class="mobile-brand">Personal Hub</span><span class="section-name"></span></div>',
  '<div class="toolbar-end"><span class="version">Preview · v01</span>',
  '<label class="theme" for="theme" title="Dark Mode">' + icon('sun') + '<md-switch id="theme" aria-label="Dark Mode"></md-switch>' + icon('moon') + '</label>',
  '<span class="avatar" role="img" aria-label="Sample profile">PH</span></div></div>',
  '<nav id="tabs" class="tabs" aria-label="Work Management pages"></nav></header>',
  '<main id="content" tabindex="-1"></main></div>',
].join('')
const rail = document.querySelector('#rail')
const toolbar = document.querySelector('#rail-toggle')
const backdrop = document.querySelector('.backdrop')
const theme = document.querySelector('#theme')
const content = document.querySelector('#content')
const tabs = document.querySelector('#tabs')
theme.selected = dark ?? systemTheme.matches
theme.addEventListener('change', () => {
  dark = theme.selected
  applyTheme()
  save()
})

const currentPath = () => location.pathname.replace(/\/+$/, '') || '/'
function normalize() {
  const path = currentPath()
  if (['/', hub, work].includes(path)) history.replaceState(null, '', work + '/Dashboard' + location.search + location.hash)
  if (path === hub + '/Settings') history.replaceState(null, '', settings)
}
function railLink(url, label, glyph, active) {
  return '<a class="rail-link" data-route href="' + url + '" title="' + label + '" aria-label="' + label + '"' +
    (active ? ' aria-current="' + (label === 'Settings' ? 'page' : 'location') + '"' : '') + '>' +
    icon(glyph) + '<span>' + label + '</span></a>'
}
function syncRail() {
  document.documentElement.classList.toggle('collapsed', collapsed)
  document.documentElement.classList.toggle('mobile-open', mobileOpen && media.matches)
  backdrop.hidden = !mobileOpen || !media.matches
  rail.inert = media.matches && !mobileOpen
  toolbar.setAttribute('aria-expanded', String(media.matches ? mobileOpen : !collapsed))
  toolbar.setAttribute('aria-label', (media.matches ? mobileOpen : !collapsed) ? 'Collapse navigation' : 'Expand navigation')
  document.querySelector('.workspace').inert = media.matches && mobileOpen
}
function dismissRail(restoreFocus) {
  mobileOpen = false
  syncRail()
  if (restoreFocus) toolbar.focus()
}
toolbar.addEventListener('click', () => {
  if (media.matches) {
    mobileOpen = true
    syncRail()
    document.querySelector('#close-rail').focus()
  } else {
    collapsed = !collapsed
    syncRail()
  }
})
backdrop.addEventListener('click', () => dismissRail(true))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobileOpen) dismissRail(true)
})
media.addEventListener('change', () => {
  const restore = mobileOpen || (media.matches && rail.contains(document.activeElement))
  dismissRail(restore)
})

const status = value => '<span class="status ' + ({ 'In progress': 'blue', 'In review': 'orange', 'Completed': 'green' }[value] ?? 'purple') + '">' + value + '</span>'
const link = (page, label) => '<a class="text-link" data-route href="' + work + '/' + page + '">' + label + icon('arrow') + '</a>'
function heading(title, detail) {
  return '<div class="page-heading"><h1>' + title + '</h1><p>' + detail + '</p></div>'
}
function projectList() {
  return '<div class="project-list">' + projects.slice(0, 3).map(([name, team, , , progress, color]) =>
    '<div class="project-row"><span class="project-icon ' + color + '">' + icon('projects') + '</span>' +
    '<div class="project-name"><strong>' + name + '</strong><span>' + team + '</span></div>' +
    '<div class="project-progress"><progress max="100" value="' + progress + '" aria-label="' + name + ' progress"></progress><span>' + progress + '%</span></div></div>').join('') + '</div>'
}
function dashboard() {
  const cards = [
    ['projects', 'purple', '4', 'Projects', '3 currently active'],
    ['tasks', 'blue', '4', 'Tracked tasks', '3 still open'],
    ['reports', 'green', '3', 'Reports', '1 updated today'],
  ]
  return '<div class="dashboard-title">' + heading('Dashboard', 'An overview of your projects and upcoming work.') +
    '<span class="date-label">December 2026</span></div>' +
    '<div class="metrics">' + cards.map(([glyph, color, count, label, detail]) =>
      '<article class="card metric"><span class="metric-icon ' + color + '">' + icon(glyph) + '</span><div><p>' + label +
      '</p><strong>' + count + '</strong><span class="metric-detail">' + detail + '</span></div></article>').join('') + '</div>' +
    '<div class="dashboard-grid"><section class="card panel"><div class="panel-header"><h2>Project progress</h2>' + link('Projects', 'View projects') +
    '</div>' + projectList() + '</section><section class="card panel"><div class="panel-header"><h2>Upcoming tasks</h2>' +
    link('Tasks', 'View tasks') + '</div><ul class="task-list">' + tasks.slice(0, 3).map(([name, project, , date]) =>
      '<li><span class="task-dot"></span><span><strong>' + name + '</strong><small>' + project +
      '</small></span><time>' + date + '</time></li>').join('') + '</ul></section></div>' +
    '<section class="card system"><span class="system-dot"></span><div><strong>System status</strong><span>Sample API and database status</span></div><span class="status green">Operational</span></section>'
}
const tables = {
  Projects: ['Track current initiatives and their progress.', ['Project', 'Team', 'Status', 'Due date', 'Progress'], projects.map(([name, team, state, date, progress]) => [name, team, status(state), date, progress + '%'])],
  Tasks: ['Review open work and upcoming deadlines.', ['Task', 'Project', 'Status', 'Due date'], tasks.map(([name, project, state, date]) => [name, project, status(state), date])],
  Resources: ['Browse example references and templates.', ['Resource', 'Type', 'Project', 'Updated'], resources],
  Documents: ['Browse example documents for your projects.', ['Document', 'Type', 'Project', 'Updated'], documents],
  Reports: ['Browse example work summaries.', ['Report', 'Period', 'Tool', 'Updated'], reports],
}
function tablePage(page) {
  const [detail, columns, rows] = tables[page]
  return heading(page, detail) + '<section class="card panel table-panel"><div class="panel-header"><h2>All ' + page.toLowerCase() +
    '</h2><label class="search">' + icon('search') + '<input id="search" type="search" aria-label="Search ' + page.toLowerCase() +
    '" placeholder="Search ' + page.toLowerCase() + '"></label></div><div class="table-scroll" tabindex="0" role="region" aria-label="' + page +
    ' table"><table><thead><tr>' + columns.map(column => '<th scope="col">' + column + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(row => '<tr>' + row.map((cell, index) => index === 0 ? '<th scope="row">' + cell + '</th>' : '<td>' + cell + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div><p id="results" class="results" aria-live="polite">' + rows.length + ' items</p></section>'
}
function settingRow(id, label, description = '') {
  return '<div class="setting-row"><div><label for="pref-' + id + '">' + label + '</label>' +
    (description ? '<small>' + description + '</small>' : '') + '</div><md-switch id="pref-' + id +
    '" data-preference="' + id + '" aria-label="Show ' + label + '"></md-switch></div>'
}
function settingsPage() {
  return heading('Settings', 'Manage navigation for this browser.') +
    '<section class="card panel settings-panel"><h2>Features configuration</h2>' +
    '<p>Choose what appears in navigation. Saved links and direct URLs still work.</p>' +
    '<h3>Navigation rail</h3>' + settingRow('work', 'Work Management', 'Show this tool in the main navigation.') +
    '<h3>Work Management header</h3>' + pages.map(page => settingRow(page, page)).join('') + '</section>'
}
function renderNavigation(page, isSettings) {
  rail.innerHTML = '<div class="brand"><span class="brand-mark">' + icon('hub') + '</span><span>Personal Hub</span>' +
    '<md-icon-button id="close-rail" aria-label="Close navigation">' + icon('close') + '</md-icon-button></div>' +
    '<nav class="rail-nav" aria-label="Main navigation">' +
    (hidden.has('work') ? '' : railLink(work + '/Dashboard', 'Work Management', 'work', Boolean(page))) +
    '<div class="rail-bottom">' + railLink(settings, 'Settings', 'settings', isSettings) + '</div></nav>'
  document.querySelector('#close-rail').addEventListener('click', () => dismissRail(true))
  const visible = page ? pages.filter(item => !hidden.has(item)) : []
  tabs.hidden = !visible.length
  tabs.setAttribute('aria-label', isSettings ? 'Settings pages' : 'Work Management pages')
  tabs.innerHTML = isSettings
    ? '<a data-route href="' + settings + '" aria-current="page">Features configuration</a>'
    : visible.map(item => '<a data-route href="' + work + '/' + item + '"' + (item === page ? ' aria-current="page"' : '') + '>' + item + '</a>').join('')
  if (isSettings) tabs.hidden = false
  syncRail()
}
function render(moveFocus = false) {
  normalize()
  const path = currentPath()
  const page = pages.find(item => path === work + '/' + item)
  const isSettings = path === settings
  document.title = (page || (isSettings ? 'Settings' : 'Page not found')) + ' · Personal Hub v01'
  document.querySelector('.section-name').textContent = page ? 'Work Management' : isSettings ? 'Settings' : ''
  renderNavigation(page, isSettings)
  content.innerHTML = isSettings ? settingsPage() : page === 'Dashboard' ? dashboard() : page ? tablePage(page) :
    heading('Page not found', 'Choose a page from the navigation or return to the Dashboard.') + link('Dashboard', 'Open Dashboard')
  for (const control of content.querySelectorAll('[data-preference]')) {
    control.selected = !hidden.has(control.dataset.preference)
    control.addEventListener('change', () => {
      const id = control.dataset.preference
      if (control.selected) hidden.delete(id)
      else hidden.add(id)
      save()
      renderNavigation(page, isSettings)
    })
  }
  const search = document.querySelector('#search')
  search?.addEventListener('input', () => {
    let count = 0
    for (const row of content.querySelectorAll('tbody tr')) {
      row.hidden = !row.textContent.toLowerCase().includes(search.value.trim().toLowerCase())
      if (!row.hidden) count++
    }
    document.querySelector('#results').textContent = count ? count + (count === 1 ? ' item' : ' items') : 'No matching items'
  })
  if (moveFocus) {
    window.scrollTo(0, 0)
    content.focus({ preventScroll: true })
  }
}
document.addEventListener('click', event => {
  const anchor = event.target.closest('a[data-route]')
  if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  if (currentPath() !== anchor.pathname) history.pushState(null, '', anchor.pathname)
  dismissRail(false)
  render(true)
})
window.addEventListener('popstate', () => {
  dismissRail(false)
  render(true)
})
render()
