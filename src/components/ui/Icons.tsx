import type { SVGProps } from 'react'
import type { SocialId } from '../../config/site'

type P = SVGProps<SVGSVGElement>

/* ---------------- Social (simple, monochrome outline marks) ---------------- */
const social: Record<SocialId, (p: P) => React.JSX.Element> = {
  instagram: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.6V21h2.9z" />
    </svg>
  ),
  linkedin: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M6.5 8.8H3.6V20h2.9V8.8zM5 4a1.7 1.7 0 100 3.4A1.7 1.7 0 005 4zm15 9.6c0-3-1.6-4.9-4.2-4.9-1.3 0-2.3.7-2.8 1.5V8.8H10.2V20h2.9v-5.9c0-1.5.7-2.5 2-2.5s1.9.9 1.9 2.5V20H20v-6.4z" />
    </svg>
  ),
  tiktok: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M16.6 3h-3v11.6a2.6 2.6 0 11-2.6-2.6c.3 0 .5 0 .8.1V9a5.6 5.6 0 104.8 5.6V8.8a7 7 0 004 1.3V7.1a4 4 0 01-4-4.1z" />
    </svg>
  ),
  behance: (p) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
      <path d="M8.2 11.4c.8-.4 1.3-1.1 1.3-2.1 0-2-1.5-2.8-3.4-2.8H1.5v11h4.8c2 0 3.8-1 3.8-3.2 0-1.4-.7-2.5-1.9-2.9zM3.7 8.3h2.1c.8 0 1.5.2 1.5 1.1 0 .8-.6 1.2-1.4 1.2H3.7V8.3zm2.4 7.4H3.7v-2.9h2.4c1 0 1.6.4 1.6 1.5s-.8 1.4-1.6 1.4zM18 9.4c-2.6 0-4.3 1.9-4.3 4.4 0 2.6 1.6 4.4 4.3 4.4 2 0 3.3-.9 4-2.9h-2c-.2.7-1.1 1.1-1.9 1.1-1.4 0-2.1-.8-2.1-2.2h6.2c.1-2.8-1.4-4.8-4.2-4.8zm-2.1 3.6c.1-1.1.8-1.8 2-1.8 1.1 0 1.7.6 1.8 1.8h-3.8zM15.4 7h4.9v1.2h-4.9z" />
    </svg>
  ),
}

export function WhatsAppIcon(p: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zm8.4-18.2A11.8 11.8 0 001.7 17.9L0 24l6.3-1.7A11.8 11.8 0 0024 12c0-3.2-1.2-6.2-3.6-8.4z" />
    </svg>
  )
}

export function PhoneIcon(p: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
      <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
    </svg>
  )
}

export function SocialIcon({ id, ...p }: { id: SocialId } & P) {
  const Icon = social[id]
  return <Icon aria-hidden {...p} />
}
