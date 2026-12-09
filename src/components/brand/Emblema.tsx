import type { ReactNode } from 'react'
import type { EmblemaId } from '@/data/esquemas'

const INK = '#3A2A4D'
const GOLD = '#D4963C'
const LAV = '#C9C2D3'

/* Formas orgánicas del certificado; cada esquema usa una distinta. */
const blobs = [
  'M50 6c22 0 40 13 40 36S77 92 50 90 8 76 8 52 28 6 50 6Z',
  'M48 8c26-2 42 18 40 40-2 24-18 42-42 40S6 70 8 46 22 10 48 8Z',
  'M54 8c20 4 36 22 32 46-4 22-24 36-46 32S6 62 12 38 34 4 54 8Z',
]

const glyphs: Record<EmblemaId, ReactNode> = {
  soldadura: (
    <>
      <path d="M22 70h34" />
      <path d="M24 70c3-5 6-5 9 0s6 5 9 0 6-5 9 0" />
      <path d="M58 30 44 58" />
      <path d="M62 24l8 4-6 10-8-4z" fill={INK} />
      <path d="M50 58l4 6M44 62l-4 5M52 50l7 1" stroke={GOLD} />
    </>
  ),
  seguridad: (
    <>
      <path d="M22 62h52" />
      <path d="M28 62c0-16 9-28 20-28s20 12 20 28" />
      <path d="M44 34v-4h8v4" />
      <path d="M40 46v16M56 46v16" stroke={GOLD} />
    </>
  ),
  electrica: (
    <>
      <path d="M54 20 34 52h16l-6 26 22-34H50l4-24z" fill={GOLD} stroke={INK} />
    </>
  ),
  neurodesarrollo: (
    <>
      <circle cx="38" cy="38" r="9" />
      <circle cx="62" cy="48" r="6" stroke={GOLD} />
      <path d="M24 74c0-12 6-20 14-20s14 8 14 20" />
      <path d="M52 74c0-8 4-14 10-14s10 6 10 14" stroke={GOLD} />
    </>
  ),
  facilitacion: (
    <>
      <rect x="24" y="24" width="48" height="34" rx="2" />
      <path d="M38 58 32 76M58 58l6 18M48 58v10" />
      <path d="M31 50l10-9 8 6 15-13" stroke={GOLD} />
    </>
  ),
  contabilidad: (
    <>
      <rect x="26" y="20" width="44" height="56" rx="3" />
      <path d="M34 34h28M34 44h28M34 54h18" />
      <path d="M56 54h6M56 64h6M34 64h14" stroke={GOLD} />
    </>
  ),
}

export function Emblema({ id, index = 0, className }: { id: EmblemaId; index?: number; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" aria-hidden="true" className={className}>
      <path d={blobs[index % blobs.length]} fill={index % 2 ? LAV : '#EFD3A6'} />
      <g fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        {glyphs[id]}
      </g>
    </svg>
  )
}
