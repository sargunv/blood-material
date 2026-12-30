// Thin boot wrapper around Blood's unmodified `host.js` providing:
// 1. `?renderer=canvas2d|webgpu` selection + live footer switcher
// 2. `?page=<slug>` deep-linking synchronized with the Wasm showcase's a11y mirror
// 3. Automatic Light/Dark footer theme sync via the showcase's brightness control label

const PAGES = [
  { slug: 'home', label: 'Home' },
  { slug: 'color', label: 'Color' },
  { slug: 'typography', label: 'Typography' },
  { slug: 'motion-shapes', label: 'Motion & Shapes' },
  { slug: 'surfaces', label: 'Elevation & Surfaces' },
  { slug: 'icons', label: 'Icons' },
  { slug: 'buttons', label: 'Buttons' },
  { slug: 'actions', label: 'Actions & FABs' },
  { slug: 'progress', label: 'Progress' },
  { slug: 'selection', label: 'Selection' },
  { slug: 'containment', label: 'Containment & Chips' },
  { slug: 'overlays', label: 'Overlays & Menus' },
  { slug: 'navigation', label: 'Navigation & Chrome' },
  { slug: 'inputs', label: 'Inputs & Pickers' },
]
const LABEL_TO_SLUG = new Map(PAGES.map(p => [p.label, p.slug]))
const SLUG_TO_LABEL = new Map(PAGES.map(p => [p.slug, p.label]))
const getLabel = el => el.getAttribute('aria-label') || el.ariaLabel || ''

const params = new URLSearchParams(window.location.search)
const requestedRenderer = (params.get('renderer') || '').toLowerCase()
const requestedPage = (params.get('page') || '').toLowerCase()

const nativeGpu = typeof navigator !== 'undefined' ? navigator.gpu : undefined
const forceCanvas2d = requestedRenderer === 'canvas2d'

if (forceCanvas2d && nativeGpu) {
  try {
    Object.defineProperty(navigator, 'gpu', {
      value: undefined,
      configurable: true,
    })
  } catch {
    // Non-configurable navigator.gpu fallback: proceed with host default.
  }
}

const btnCanvas = document.getElementById('btn-canvas2d')
const btnWebGpu = document.getElementById('btn-webgpu')
const noteEl = document.getElementById('renderer-note')
const statusEl = document.getElementById('status')
const accessEl = document.getElementById('access')

let currentSlug = SLUG_TO_LABEL.has(requestedPage) ? requestedPage : 'home'
let webgpuAvailable = !!nativeGpu
let activeRenderer = forceCanvas2d ? 'canvas2d' : (webgpuAvailable ? 'webgpu' : 'canvas2d')
let pendingInitialPage = SLUG_TO_LABEL.has(requestedPage) && requestedPage !== 'home' ? requestedPage : null

function buildUrl(nextRenderer, nextSlug) {
  const url = new URL(window.location.href)
  if (nextRenderer) url.searchParams.set('renderer', nextRenderer)
  else url.searchParams.delete('renderer')
  if (nextSlug && nextSlug !== 'home') url.searchParams.set('page', nextSlug)
  else url.searchParams.delete('page')
  return url
}

function updateSwitchUi() {
  if (btnCanvas) {
    btnCanvas.setAttribute('aria-pressed', activeRenderer === 'canvas2d' ? 'true' : 'false')
  }
  if (btnWebGpu) {
    btnWebGpu.setAttribute('aria-pressed', activeRenderer === 'webgpu' ? 'true' : 'false')
    btnWebGpu.disabled = !webgpuAvailable
    btnWebGpu.title = webgpuAvailable
      ? 'Switch to WebGPU WGSL shader renderer'
      : 'WebGPU unavailable in this browser'
  }
  if (noteEl) {
    if (!webgpuAvailable) {
      noteEl.hidden = false
      noteEl.textContent = 'WebGPU unavailable'
    } else {
      noteEl.hidden = true
      noteEl.textContent = ''
    }
  }
}

function switchRenderer(target) {
  if (target === activeRenderer) return
  if (target === 'webgpu' && !webgpuAvailable) return
  window.location.assign(buildUrl(target, currentSlug).toString())
}

btnCanvas?.addEventListener('click', () => switchRenderer('canvas2d'))
btnWebGpu?.addEventListener('click', () => switchRenderer('webgpu'))

function syncStatus() {
  const txt = statusEl?.textContent || ''
  if (txt.includes('WebGPU')) {
    activeRenderer = 'webgpu'
    webgpuAvailable = true
    updateSwitchUi()
  } else if (txt.includes('Canvas 2D')) {
    activeRenderer = 'canvas2d'
    if (!forceCanvas2d) {
      // Requested auto/webgpu but render.js fell back to Canvas 2D -> no usable WebGPU adapter.
      webgpuAvailable = false
    }
    updateSwitchUi()
  }
}

if (forceCanvas2d && nativeGpu && typeof nativeGpu.requestAdapter === 'function') {
  nativeGpu.requestAdapter().then(adapter => {
    if (!adapter) {
      webgpuAvailable = false
      updateSwitchUi()
    }
  }).catch(() => {
    webgpuAvailable = false
    updateSwitchUi()
  })
}

updateSwitchUi()

if (statusEl) {
  new MutationObserver(syncStatus).observe(statusEl, {
    childList: true,
    characterData: true,
    subtree: true,
  })
}

const SLUG_TO_KEY = new Map([
  ['home', '1'],
  ['color', '2'],
  ['typography', '3'],
  ['motion-shapes', '4'],
  ['surfaces', '5'],
  ['icons', '6'],
  ['buttons', '7'],
  ['actions', '8'],
  ['progress', '9'],
  ['selection', '0'],
  ['containment', 'c'],
  ['overlays', 'o'],
  ['navigation', 'n'],
  ['inputs', 'i'],
])
const observedAccess = new WeakSet()

function syncAccessState() {
  const buttons = document.querySelectorAll('#access button, #access-overlay button')
  if (buttons.length === 0) return

  // 1. Sync HTML footer polarity with the showcase's live Light/Dark state, including while
  //    a scrolled Compact/Medium modal Theme Settings sheet is open inside `#access-overlay`.
  let detectedTheme = null
  for (const b of buttons) {
    const lbl = getLabel(b)
    const desc = b.getAttribute('aria-description') || ''
    if (lbl === 'Switch to dark mode' || desc === 'Light theme') {
      detectedTheme = 'light'
      break
    } else if (lbl === 'Switch to light mode' || desc === 'Dark theme') {
      detectedTheme = 'dark'
      break
    }
  }
  if (!detectedTheme) {
    for (const b of buttons) {
      if (b.getAttribute('aria-pressed') !== 'true') continue
      const lbl = getLabel(b)
      if (lbl === 'Light') { detectedTheme = 'light'; break }
      if (lbl === 'Dark') { detectedTheme = 'dark'; break }
    }
  }
  if (detectedTheme) {
    document.documentElement.dataset.theme = detectedTheme
  }

  // 2. Determine the true active page from the pinned top-bar control's `aria-description`
  //    (always mounted regardless of rail scroll or Compact 5-tab bar), falling back to active
  //    nav items in `LABEL_TO_SLUG`.
  let activeSlug = null
  for (const b of buttons) {
    const lbl = getLabel(b)
    if (lbl === 'Switch to light mode' || lbl === 'Switch to dark mode') {
      const slug = LABEL_TO_SLUG.get(b.getAttribute('aria-description') || '')
      if (slug) {
        activeSlug = slug
        break
      }
    }
  }
  if (!activeSlug) {
    for (const b of buttons) {
      if (b.getAttribute('aria-pressed') !== 'true') continue
      const slug = LABEL_TO_SLUG.get(getLabel(b))
      if (slug) {
        activeSlug = slug
        break
      }
    }
  }

  // 3. Resolve initial `?page=<slug>` once via the '1'..'0'/'c'/'o' keyboard shortcuts (works on every
  //    viewport size including short 680x320 rails and Compact 390x728), and clear
  //    `pendingInitialPage` immediately so it can never hijack subsequent user navigation.
  if (pendingInitialPage) {
    const targetSlug = pendingInitialPage
    pendingInitialPage = null
    if (activeSlug !== targetSlug) {
      const digit = SLUG_TO_KEY.get(targetSlug)
      if (digit && surfaceEl) {
        surfaceEl.dispatchEvent(new KeyboardEvent('keydown', {
          key: digit,
          bubbles: true,
          cancelable: true,
        }))
        return
      }
    }
  }

  // 4. Reflect the live active page back into `?page=<slug>`.
  if (activeSlug && activeSlug !== currentSlug) {
    currentSlug = activeSlug
    const nextUrl = buildUrl(requestedRenderer || null, currentSlug)
    window.history.replaceState(null, '', nextUrl.toString())
  }
}

const accessObserver = new MutationObserver(syncAccessState)
function observeAccessNode(el) {
  if (!el || observedAccess.has(el)) return
  observedAccess.add(el)
  accessObserver.observe(el, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'aria-label', 'aria-description'],
  })
}

const surfaceEl = document.getElementById('surface')
if (surfaceEl) {
  new MutationObserver(() => {
    observeAccessNode(document.getElementById('access'))
    observeAccessNode(document.getElementById('access-overlay'))
    syncAccessState()
  }).observe(surfaceEl, { childList: true })
}
observeAccessNode(accessEl)
observeAccessNode(document.getElementById('access-overlay'))

import('./host.js').then(() => {
  observeAccessNode(document.getElementById('access'))
  observeAccessNode(document.getElementById('access-overlay'))
  syncStatus()
  syncAccessState()
})
