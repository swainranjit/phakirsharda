import { useEffect } from 'react'
import { headTags } from '../data/seo.js'

// Applies a page's SEO tags (title, description, robots, canonical, Open Graph, Twitter, JSON-LD)
// from src/data/seo.js. The same tags are written into each route's HTML at build time
// (scripts/seo.mjs), so this only has to keep <head> correct during client-side navigation.
//
// Managed elements carry `data-seo`. Existing ones are updated in place (never duplicated), and any
// managed element the new page does not use (e.g. canonical on the 404 page) is removed.

function selectorFor(t) {
  if (t.tag === 'meta') return t.name ? `meta[name="${t.name}"]` : `meta[property="${t.property}"]`
  if (t.tag === 'link') return `link[rel="${t.rel}"]`
  if (t.tag === 'script') return `script#${t.id}`
  return null
}

function applyTag(t) {
  if (t.tag === 'title') {
    document.title = t.text
    return null
  }
  let el = document.head.querySelector(selectorFor(t))
  if (!el) {
    el = document.createElement(t.tag)
    document.head.appendChild(el)
  }
  for (const [k, v] of Object.entries(t)) {
    if (k === 'tag') continue
    if (k === 'text') el.textContent = v
    else el.setAttribute(k, v)
  }
  el.setAttribute('data-seo', '')
  return el
}

/** @param {object} page an entry from `pages` or `businessPages` in src/data/seo.js */
export default function usePageMeta(page) {
  useEffect(() => {
    if (!page) return
    const touched = new Set(headTags(page).map(applyTag).filter(Boolean))
    for (const el of document.head.querySelectorAll('[data-seo]')) {
      if (!touched.has(el)) el.remove()
    }
  }, [page])
}
