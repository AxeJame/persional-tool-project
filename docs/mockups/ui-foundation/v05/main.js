import '@material/web/switch/switch.js'
import { styles } from '@material/web/typography/md-typescale-styles.js'
import { projects, tasks, resources, documents, reports } from './data.js'
import './style.css'

document.adoptedStyleSheets.push(styles.styleSheet)
const hub = '/PersonalHub'
const settings = hub + '/Settings/FeaturesConfiguration'
const modules = ['Dashboard', 'Projects', 'Tasks', 'Resources', 'Documents', 'Reports']
const workspaces = [
  { id: 'Working', name: 'Working', icon: 'briefcase', organizations: [
    { id: 'Visco', name: 'VISCO', modules },
    { id: 'Northwind', name: 'Northwind', modules: ['Dashboard', 'Projects'], rows: [
      ['Warehouse refresh', 'Operations', 'In progress', 'Dec 20', 60],
      ['Supplier review', 'Procurement', 'Ready', 'Dec 23', 25],
    ] },
  ] },
  { id: 'MusicIndustry', name: 'Music Industry', icon: 'music', organizations: [
    { id: 'DIIJAM', name: 'DIIJAM', modules: ['Dashboard', 'Resources'], rows: [
      ['Winter session stems', 'Audio assets', 'Winter Sessions', 'Dec 11'],
      ['Venue production notes', 'Reference', 'Live Studio', 'Dec 8'],
    ] },
  ] },
  { id: 'POS', name: 'POS', icon: 'register', organizations: [
    { id: 'HARAVAN', name: 'HARAVAN', modules: ['Dashboard', 'Reports'], rows: [
      ['Daily sales', 'Dec 12', 'Main counter', 'Dec 12'],
      ['Inventory summary', 'December', 'Stockroom', 'Dec 10'],
    ] },
  ] },
]
const defaultDashboard = hub + '/Working/Visco/Dashboard'
const modulePath = (workspace, organization, page) => [hub, workspace.id, organization.id, page].join('/')
const preferenceId = (workspace, organization, page) => [workspace.id, organization.id, page].join('-')
const icons = {
  settings: 'M3 6h5m4 0h9M3 12h11m4 0h3M3 18h4m4 0h10M12 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0m6 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0m-7 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0',
  briefcase: 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M10 12v2h4v-2',
  music: 'M9 18V6l11-2v12 M9 18a3 2 0 1 1-6 0 3 2 0 1 1 6 0 M20 16a3 2 0 1 1-6 0 3 2 0 1 1 6 0',
  register: 'M5 3h14v7H5z M5 10l-3 5v5h20v-5l-3-5 M2 15h20 M10 17.5h4 M8 6.5h8',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  projects: 'M3 7V4h7l2 3h9v13H3z',
  tasks: 'M5 3h14v18H5z M8 12l2 2 5-5',
  reports: 'M4 20h16M7 16v-4m5 4V8m5 8V4',
  sun: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z',
  search: 'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm5 11 5 5',
}
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + icons[name] + '"/></svg>'
const key = 'personal-hub-v05'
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
  '<div class="toolbar"><nav id="primary-nav" class="primary-nav" aria-label="Workspaces"></nav>',
  '<div class="toolbar-end"><span class="version">Preview v05</span>',
  '<a id="settings-link" class="settings-link" data-route href="' + settings + '" aria-label="Settings" title="Settings">' + icon('settings') + '</a>',
  '<label class="theme" for="theme" title="Dark Mode">' + icon('sun') + '<md-switch id="theme" aria-label="Dark Mode"></md-switch>' + icon('moon') + '</label>',
  '<span class="avatar" role="img" aria-label="Sample profile">PH</span></div>',
  '<div id="organizations" class="organizations" hidden></div></div>',
  '<div id="context" class="context" hidden><span id="organization-name" class="organization-name"></span>',
  '<nav id="tabs" class="tabs" aria-label="Modules"></nav></div></header>',
  '<main id="content" tabindex="-1"></main></div>',
].join('')
const primaryNav = document.querySelector('#primary-nav')
const organizations = document.querySelector('#organizations')
const context = document.querySelector('#context')
const organizationName = document.querySelector('#organization-name')
const settingsLink = document.querySelector('#settings-link')
let openWorkspaceButton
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
  if (['/', hub].includes(path)) history.replaceState(null, '', defaultDashboard + location.search + location.hash)
  if (path === hub + '/Settings') history.replaceState(null, '', settings)
}

function closeOrganizations(restoreFocus = false) {
  if (!openWorkspaceButton) return
  openWorkspaceButton.setAttribute('aria-expanded', 'false')
  organizations.hidden = true
  if (restoreFocus) openWorkspaceButton.focus()
  openWorkspaceButton = undefined
}

function toggleOrganizations(button) {
  const wasOpen = button === openWorkspaceButton
  closeOrganizations()
  if (wasOpen) return

  const workspace = workspaces.find(item => item.id === button.dataset.workspace)
  openWorkspaceButton = button
  button.setAttribute('aria-expanded', 'true')
  organizations.setAttribute('aria-label', workspace.name + ' organizations')
  organizations.innerHTML = '<p class="organization-menu-title">' + workspace.name + ' organizations</p>' +
    workspace.organizations.map(organization => {
      const path = modulePath(workspace, organization, '')
      const selected = currentPath().startsWith(path)
      return '<a data-route href="' + path + 'Dashboard"' + (selected ? ' aria-current="location"' : '') +
        '>' + organization.name + '</a>'
    }).join('')
  organizations.hidden = false
  organizations.querySelector('a').focus({ preventScroll: true })
}

primaryNav.addEventListener('click', event => {
  const button = event.target.closest('[data-workspace]')
  if (button) toggleOrganizations(button)
})
document.addEventListener('pointerdown', event => {
  if (!organizations.contains(event.target) && !event.target.closest('[data-workspace]')) closeOrganizations()
})
document.addEventListener('focusin', event => {
  if (openWorkspaceButton && event.target !== openWorkspaceButton && !organizations.contains(event.target)) closeOrganizations()
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && openWorkspaceButton) {
    event.preventDefault()
    closeOrganizations(true)
  }
})

const status = value => '<span class="status ' + ({ 'In progress': 'blue', 'In review': 'orange', 'Completed': 'green' }[value] ?? 'purple') + '">' + value + '</span>'
const link = (path, page, label) => '<a class="text-link" data-route href="' + path + page + '">' + label + icon('arrow') + '</a>'
function heading(title, detail) {
  return '<div class="page-heading"><h1>' + title + '</h1><p>' + detail + '</p></div>'
}
function projectList() {
  return '<div class="project-list">' + projects.slice(0, 3).map(([name, team, , , progress, color]) =>
    '<div class="project-row"><span class="project-icon ' + color + '">' + icon('projects') + '</span>' +
    '<div class="project-name"><strong>' + name + '</strong><span>' + team + '</span></div>' +
    '<div class="project-progress"><progress max="100" value="' + progress + '" aria-label="' + name + ' progress"></progress><span>' + progress + '%</span></div></div>').join('') + '</div>'
}
function dashboard(workspace, organization) {
  const path = modulePath(workspace, organization, '')
  if (organization.id !== 'Visco') {
    const [page] = organization.modules.slice(1)
    return heading('Dashboard', organization.name + ' ? ' + workspace.name) +
      '<section class="card panel sample-summary"><div class="panel-header"><h2>Recent ' + page.toLowerCase() +
      '</h2>' + link(path, page, 'Open ' + page.toLowerCase()) + '</div><ul class="task-list">' +
      organization.rows.map(([name, detail]) => '<li><span class="task-dot"></span><span><strong>' + name +
        '</strong><small>' + detail + '</small></span></li>').join('') + '</ul></section>'
  }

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
    '<div class="dashboard-grid"><section class="card panel"><div class="panel-header"><h2>Project progress</h2>' + link(path, 'Projects', 'View projects') +
    '</div>' + projectList() + '</section><section class="card panel"><div class="panel-header"><h2>Upcoming tasks</h2>' +
    link(path, 'Tasks', 'View tasks') + '</div><ul class="task-list">' + tasks.slice(0, 3).map(([name, project, , date]) =>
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
function tablePage(organization, page) {
  const [detail, columns, viscoRows] = tables[page]
  let rows = organization.rows ?? viscoRows
  if (organization.rows && page === 'Projects') {
    rows = rows.map(([name, team, state, date, progress]) => [name, team, status(state), date, progress + '%'])
  }
  return heading(page, detail) + '<section class="card panel table-panel"><div class="panel-header"><h2>All ' + page.toLowerCase() +
    '</h2><label class="search">' + icon('search') + '<input id="search" type="search" aria-label="Search ' + page.toLowerCase() +
    '" placeholder="Search ' + page.toLowerCase() + '"></label></div><div class="table-scroll" tabindex="0" role="region" aria-label="' + page +
    ' table"><table><thead><tr>' + columns.map(column => '<th scope="col">' + column + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(row => '<tr>' + row.map((cell, index) => index === 0 ? '<th scope="row">' + cell + '</th>' : '<td>' + cell + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div><p id="results" class="results" aria-live="polite">' + rows.length + ' items</p></section>'
}
function settingRow(id, label, organization) {
  return '<div class="setting-row"><div><label for="pref-' + id + '">' + label + '</label>' +
    '</div><md-switch id="pref-' + id +
    '" data-preference="' + id + '" aria-label="Show ' + label + ' for ' + organization + '"></md-switch></div>'
}
function settingsPage() {
  return heading('Settings', 'Manage navigation for this browser.') +
    '<section class="card panel settings-panel"><h2>Features configuration</h2>' +
    '<p>Choose which modules appear for each organization. Direct URLs still work.</p>' +
    workspaces.map(workspace => workspace.organizations.map(organization =>
      '<details class="settings-group"><summary>' + workspace.name + ' ? ' + organization.name + '</summary>' +
      organization.modules.map(page => settingRow(preferenceId(workspace, organization, page), page, organization.name)).join('') +
      '</details>'
    ).join('')).join('') + '</section>'
}

function renderNavigation(workspace, organization, page, isSettings) {
  primaryNav.innerHTML = workspaces.map(item => {
    const isCurrent = item === workspace
    const label = isCurrent ? item.name + ': ' + organization.name : item.name
    return '<button type="button" class="workspace-button" data-workspace="' + item.id +
      '" aria-controls="organizations" aria-expanded="false" aria-label="' + label + '"' +
      (isCurrent ? ' aria-current="location"' : '') + '>' + icon(item.icon) +
      (isCurrent ? '<span aria-hidden="true">' + label + '</span>' : '') + '</button>'
  }).join('')
  if (isSettings) settingsLink.setAttribute('aria-current', 'page')
  else settingsLink.removeAttribute('aria-current')

  context.hidden = !organization && !isSettings
  organizationName.textContent = organization?.name ?? 'Settings'
  if (isSettings) {
    tabs.hidden = false
    tabs.innerHTML = '<a data-route href="' + settings + '" aria-current="page">Features configuration</a>'
    return
  }

  const visible = organization?.modules.filter(item => !hidden.has(preferenceId(workspace, organization, item))) ?? []
  tabs.hidden = !visible.length
  tabs.innerHTML = visible.map(item => '<a data-route href="' + modulePath(workspace, organization, item) + '"' +
    (item === page ? ' aria-current="page"' : '') + '>' + item + '</a>').join('')
  tabs.scrollLeft = 0
  const selected = tabs.querySelector('[aria-current]')
  if (selected && selected.offsetLeft + selected.offsetWidth > tabs.clientWidth) {
    tabs.scrollLeft = selected.offsetLeft
  }
}
function render(moveFocus = false) {
  closeOrganizations()
  normalize()
  const path = currentPath()
  const [, , workspaceId, organizationId, moduleId] = path.split('/')
  const candidate = workspaces.find(item => item.id === workspaceId)
  const organization = candidate?.organizations.find(item =>
    item.id === organizationId && item.modules.includes(moduleId) && path === modulePath(candidate, item, moduleId))
  const workspace = organization ? candidate : undefined
  const isSettings = path === settings
  document.title = (organization ? organization.name + ' ? ' + moduleId : isSettings ? 'Settings' : 'Page not found') +
    ' ? Personal Hub v05'
  renderNavigation(workspace, organization, moduleId, isSettings)
  content.innerHTML = isSettings ? settingsPage() : organization ?
    (moduleId === 'Dashboard' ? dashboard(workspace, organization) : tablePage(organization, moduleId)) :
    heading('Page not found', 'Choose a workspace or return to the Dashboard.') +
    '<a class="text-link" data-route href="' + defaultDashboard + '">Open Dashboard' + icon('arrow') + '</a>'
  for (const control of content.querySelectorAll('[data-preference]')) {
    control.selected = !hidden.has(control.dataset.preference)
    control.addEventListener('change', () => {
      const id = control.dataset.preference
      if (control.selected) hidden.delete(id)
      else hidden.add(id)
      save()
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
