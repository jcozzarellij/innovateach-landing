import { cn } from '@/lib/utils'

type Tone = 'color' | 'blanco'

const ink = (tone: Tone) => (tone === 'blanco' ? '#FBF8F3' : '#3A2A4D')
const gold = (tone: Tone) => (tone === 'blanco' ? '#E2AE5E' : '#D4963C')

/** Logotipo horizontal redibujado del certificado: libro abierto + wordmark + bajada. */
export function Logo({ tone = 'color', className }: { tone?: Tone; className?: string }) {
  return (
    <svg
      viewBox="0 0 620 150"
      role="img"
      aria-label="Innovateach S.A. · Capacitación e Innovaciones"
      className={cn('h-auto', className)}
    >
      <path
        d="M256 48V15Q192 3 132 19 72 3 10 15v104h108l14 15 14-15h102v-17"
        fill="none"
        stroke={ink(tone)}
        strokeWidth="9"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <text
        x="26"
        y="95"
        textLength="222"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="'Encode Sans Semi Condensed', sans-serif"
        fontWeight="700"
        fontSize="74"
        letterSpacing="-1.5"
        fill={ink(tone)}
      >
        Innova
      </text>
      <text
        x="262"
        y="95"
        textLength="350"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="'Encode Sans Semi Condensed', sans-serif"
        fontWeight="700"
        fontSize="74"
        letterSpacing="-1.5"
        fill={gold(tone)}
      >
        teach S.A.
      </text>
      <text
        x="262"
        y="128"
        textLength="350"
        lengthAdjust="spacingAndGlyphs"
        fontFamily="'Encode Sans Variable', 'Encode Sans', sans-serif"
        fontWeight="500"
        fontSize="27"
        fill={ink(tone)}
      >
        Capacitación e Innovaciones
      </text>
    </svg>
  )
}

/** Monograma "It" dentro del libro abierto. */
export function Monograma({ tone = 'color', className }: { tone?: Tone; className?: string }) {
  return (
    <svg viewBox="0 0 100 112" role="img" aria-label="Innovateach" className={className}>
      <MonogramaShapes ink={ink(tone)} gold={gold(tone)} />
    </svg>
  )
}

export function MonogramaShapes({ ink, gold }: { ink: string; gold: string }) {
  return (
    <>
      <path
        d="M88 34V12Q69 5 50 15 31 5 12 12v78h27l11 12 11-12h27V72"
        fill="none"
        stroke={ink}
        strokeWidth="7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <rect x="27" y="32" width="11" height="48" rx="1.5" fill={ink} />
      <path
        d="M51 24h11v14h12v10H62v17c0 4 2 6 6 6h6v10h-8c-10 0-15-5-15-15V48h-6V38h6z"
        fill={gold}
      />
    </>
  )
}
