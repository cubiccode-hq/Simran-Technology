import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view via IntersectionObserver.
 * Picks the entry nearest the top of the viewport among those visible.
 *
 * Sections below the fold are code-split and mount after the first paint, so
 * the observer is re-attached whenever a previously missing section id turns
 * up in the DOM. Without that, the nav would only ever highlight the sections
 * that were present on the initial render.
 */
export function useScrollSpy(ids: string[], rootMargin = '-45% 0px -50% 0px') {
  const [active, setActive] = useState<string>(ids[0] ?? '')
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key.split('|').filter(Boolean)
    if (!sectionIds.length) return

    const visible = new Map<string, number>()
    let io: IntersectionObserver | null = null
    let observedCount = 0

    const handle: IntersectionObserverCallback = (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.set(e.target.id, e.boundingClientRect.top)
        else visible.delete(e.target.id)
      }
      if (visible.size) {
        const best = [...visible.entries()].sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]))[0]
        setActive(best[0])
      }
    }

    const attach = () => {
      const els = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => Boolean(el))

      if (els.length === observedCount) return els.length

      io?.disconnect()
      visible.clear()
      io = new IntersectionObserver(handle, { rootMargin, threshold: 0 })
      els.forEach((el) => io!.observe(el))
      observedCount = els.length
      return els.length
    }

    attach()

    // Watch for the lazily-mounted sections, then stop once all are present.
    const mo = new MutationObserver(() => {
      if (attach() === sectionIds.length) mo.disconnect()
    })
    if (observedCount < sectionIds.length) {
      mo.observe(document.body, { childList: true, subtree: true })
    }

    return () => {
      mo.disconnect()
      io?.disconnect()
    }
  }, [key, rootMargin])

  return active
}
