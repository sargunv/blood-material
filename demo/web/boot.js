// Thin boot wrapper around Blood's unmodified `host.js` providing:
// 1. `?renderer=canvas2d|webgpu` selection + live footer switcher
// 2. `?page=<slug>` deep-linking synchronized with the Wasm showcase's a11y mirror

const PAGES = [
  { slug: 'home', label: 'Home' },
  { slug: 'color', label: 'Color' },
  { slug: 'typography', label: 'Typography' },
  { slug: 'motion-shapes', label: 'Motion & Shapes' },
  { slug: 'surfaces', label: 'Elevation & Surfaces' },
  { slug: 'icons', label: 'Icons' },
  { slug: 'buttons', label: 'Buttons' },
]
const LABEL_TO_SLUG = new Map(PAGES.map(p => [p.label, p.slug]))
const SLUG_TO_LABEL = new Map(PAGES.map(p => [p.slug, p.label]))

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

function syncAccessPage() {
  if (!accessEl) return
  const buttons = accessEl.querySelectorAll('button')
  if (pendingInitialPage) {
    const wantLabel = SLUG_TO_LABEL.get(pendingInitialPage)
    for (const b of buttons) {
      if (b.ariaLabel === wantLabel) {
        pendingInitialPage = null
        if (b.getAttribute('aria-pressed') !== 'true') {
          b.click()
        }
        return
      }
    }
    return
  }
  for (const b of buttons) {
    if (b.getAttribute('aria-pressed') === 'true') {
      const slug = LABEL_TO_SLUG.get(b.ariaLabel || '')
      if (slug && slug !== currentSlug) {
        currentSlug = slug
        const nextUrl = buildUrl(requestedRenderer || null, currentSlug)
        window.history.replaceState(null, '', nextUrl.toString())
      }
      return
    }
  }
}

if (accessEl) {
  new MutationObserver(syncAccessPage).observe(accessEl, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-pressed', 'aria-label'],
  })
}

import('./host.js').then(() => {
  syncStatus()
  syncAccessPage()
})
