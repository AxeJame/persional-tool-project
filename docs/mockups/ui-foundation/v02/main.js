import '@material/web/switch/switch.js'
import { styles } from '@material/web/typography/md-typescale-styles.js'
import { projects, tasks, resources, documents, reports } from './data.js'
import './style.css'

document.adoptedStyleSheets.push(styles.styleSheet)
const hub = '/PersonalHub'
const work = hub + '/WorkManagement'
const toolA = hub + '/ToolA'
const settings = hub + '/Settings/FeaturesConfiguration'
const pages = ['Dashboard', 'Projects', 'Tasks', 'Resources', 'Documents', 'Reports']
const icons = {
  hub: 'M12 2 22 8v8l-10 6-10-6V8z M2 8l10 6 10-6 M12 14v8',
  work: 'M3 6h18v14H3z M8 6V3h8v3 M3 12h18 M10 12v2h4v-2',
  settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  tool: 'M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  projects: 'M3 7V4h7l2 3h9v13H3z',
  tasks: 'M5 3h14v18H5z M8 12l2 2 5-5',
  reports: 'M4 20h16M7 16v-4m5 4V8m5 8V4',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',
  search: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm5 11 5 5',
}
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[name] + '"/></svg>'
const key = 'personal-hub-v02'
const systemTheme = matchMedia('(prefers-color-scheme: dark)')
let saved = {}
try { saved = JSON.parse(localStorage.getItem(key)) || {} } catch {}
const hidden = new Set(Array.isArray(saved.hidden) ? saved.hidden : [])
let dark = typeof saved.dark === 'boolean' ? saved.dark : undefined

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
  '<div class="workspace"><header class="header">',
  '<div class="toolbar"><div class="brand"><span class="brand-mark">' + icon('hub') + '</span><span>Personal Hub</span></div>',
  '<nav id="primary-nav" class="primary-nav" aria-label="Main navigation"></nav>',
  '<div class="toolbar-end"><span class="version">Preview · v02</span>',
  '<label class="theme" for="theme" title="Dark Mode">' + icon('sun') + '<md-switch id="theme" aria-label="Dark Mode"></md-switch>' + icon('moon') + '</label>',
  '<span class="avatar" role="img" aria-label="Sample profile">PH</span></div></div>',
  '<nav id="tabs" class="tabs" aria-label="Work Management pages"></nav></header>',
  '<main id="content" tabindex="-1"></main></div>',
].join('')
const primaryNav = document.querySelector('#primary-nav')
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
const destinations = [
  { id: 'work', label: 'Work Management', icon: 'work', url: work + '/Dashboard' },
  { id: 'tool-a', label: 'Tool A', icon: 'tool', url: toolA },
  { id: 'settings', label: 'Settings', icon: 'settings', url: settings },
]

function primaryLink(destination, active) {
  const { id, url, label, icon: glyph } = destination
  const current = id === 'work' ? 'location' : 'page'
  return '<a class="primary-link" data-route href="' + url + '" aria-label="' + label + '"' +
    (active ? ' aria-current="' + current + '"' : '') + '>' +
    '<span class="primary-icon">' + icon(glyph) + '</span><span class="primary-label" aria-hidden="true">' +
    label + '</span></a>'
}

primaryNav.addEventListener('keydown', event => {
  if (event.key === 'Escape') event.target.classList.add('dismiss-label')
})
primaryNav.addEventListener('focusout', event => event.target.classList.remove('dismiss-label'))
primaryNav.addEventListener('pointerout', event => {
  const item = event.target.closest('.primary-link')
  if (item && !item.contains(event.relatedTarget)) item.classList.remove('dismiss-label')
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
    '<h3>Main navigation</h3>' + destinations.filter(item => item.id !== 'settings').map(item =>
      settingRow(item.id, item.label)).join('') +
    '<h3>Work Management header</h3>' + pages.map(page => settingRow(page, page)).join('') + '</section>'
}
function renderNavigation(page, isSettings, isToolA) {
  const active = page ? 'work' : isSettings ? 'settings' : isToolA ? 'tool-a' : ''
  primaryNav.innerHTML = destinations.filter(item => item.id === 'settings' || !hidden.has(item.id))
    .map(item => primaryLink(item, item.id === active)).join('')
  const visible = page ? pages.filter(item => !hidden.has(item)) : []
  tabs.hidden = !visible.length
  tabs.setAttribute('aria-label', isSettings ? 'Settings pages' : 'Work Management pages')
  tabs.innerHTML = isSettings
    ? '<a data-route href="' + settings + '" aria-current="page">Features configuration</a>'
    : visible.map(item => '<a data-route href="' + work + '/' + item + '"' + (item === page ? ' aria-current="page"' : '') + '>' + item + '</a>').join('')
  if (isSettings) tabs.hidden = false
}
function render(moveFocus = false) {
  normalize()
  const path = currentPath()
  const page = pages.find(item => path === work + '/' + item)
  const isSettings = path === settings
  const isToolA = path === toolA
  document.title = (page || (isSettings ? 'Settings' : isToolA ? 'Tool A' : 'Page not found')) + ' · Personal Hub v02'
  renderNavigation(page, isSettings, isToolA)
  content.innerHTML = isSettings ? settingsPage() : page === 'Dashboard' ? dashboard() : page ? tablePage(page) : isToolA ?
    heading('Tool A', 'Sample workspace for a separate tool.') +
    '<section class="card panel tool-sample"><h2>Recent activity</h2><ul class="task-list">' +
    '<li><span class="task-dot"></span><span><strong>Workspace created</strong><small>Demo workspace</small></span><time>Dec 12</time></li>' +
    '<li><span class="task-dot"></span><span><strong>Sample items added</strong><small>Demo workspace</small></span><time>Dec 14</time></li></ul></section>' :
    heading('Page not found', 'Choose a page from the navigation or return to the Dashboard.') + link('Dashboard', 'Open Dashboard')
  for (const control of content.querySelectorAll('[data-preference]')) {
    control.selected = !hidden.has(control.dataset.preference)
    control.addEventListener('change', () => {
      const id = control.dataset.preference
      if (control.selected) hidden.delete(id)
      else hidden.add(id)
      save()
      renderNavigation(page, isSettings, isToolA)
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
  render(true)
})
window.addEventListener('popstate', () => {
  render(true)
})
render()
