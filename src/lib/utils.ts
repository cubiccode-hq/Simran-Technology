import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Absolute asset URL that respects Vite's base path. */
export function asset(file: string) {
  return `${import.meta.env.BASE_URL}assets/${file}`
}

/** Digits-only phone for tel: / wa.me links. */
export function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function waHref(phone: string, message?: string) {
  const digits = phone.replace(/\D/g, '')
  const q = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${q}`
}

/** Scroll to a section id, accounting for the sticky header. */
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).__lenis
  if (lenis) lenis.scrollTo(el, { offset: -88, duration: 1.15 })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
