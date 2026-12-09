import { pasos } from '@/data/proceso'

type Pt = [number, number]

/** Curva suave (Catmull-Rom → Bézier) que pasa por cada estación. */
function smoothPath(pts: Pt[]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`
  }
  return d
}

type Label = { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }

const layouts = {
  wide: {
    box: [640, 560] as const,
    pts: [
      [64, 64], [300, 46], [560, 104], [474, 244], [206, 262], [104, 392], [336, 452], [572, 500],
    ] as Pt[],
    labels: [
      { dx: 0, dy: 52, anchor: 'middle' }, { dx: 0, dy: 52, anchor: 'middle' },
      { dx: 0, dy: 52, anchor: 'middle' }, { dx: 0, dy: 52, anchor: 'middle' },
      { dx: 0, dy: 52, anchor: 'middle' }, { dx: 0, dy: 52, anchor: 'middle' },
      { dx: 0, dy: 52, anchor: 'middle' }, { dx: 0, dy: 52, anchor: 'middle' },
    ] as Label[],
    font: 19,
    r: 21,
  },
  narrow: {
    box: [360, 530] as const,
    pts: [
      [44, 34], [300, 98], [60, 162], [300, 226], [60, 290], [300, 354], [60, 418], [300, 482],
    ] as Pt[],
    labels: [
      { dx: 34, dy: 6, anchor: 'start' }, { dx: -34, dy: 6, anchor: 'end' },
      { dx: 34, dy: 6, anchor: 'start' }, { dx: -34, dy: 6, anchor: 'end' },
      { dx: 34, dy: 6, anchor: 'start' }, { dx: -34, dy: 6, anchor: 'end' },
      { dx: 34, dy: 6, anchor: 'start' }, { dx: -34, dy: 6, anchor: 'end' },
    ] as Label[],
    font: 17,
    r: 19,
  },
}

export function RouteMap({ variant, className }: { variant: keyof typeof layouts; className?: string }) {
  const l = layouts[variant]
  const d = smoothPath(l.pts)
  return (
    <nav aria-label="Los 8 pasos de la certificación" className={className}>
      <svg viewBox={`0 0 ${l.box[0]} ${l.box[1]}`} className="h-auto w-full overflow-visible">
        <path d={d} fill="none" stroke="#FBF8F3" strokeOpacity=".14" strokeWidth="14" strokeLinecap="round" />
        <path
          d={d}
          pathLength={1}
          className="route-draw"
          fill="none"
          stroke="#D4963C"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {l.pts.map(([x, y], i) => {
          const lab = l.labels[i]
          const last = i === l.pts.length - 1
          return (
            <a
              key={i}
              href={`#paso-${i + 1}`}
              className="station group outline-none"
              style={{ ['--i' as string]: i }}
            >
              <title>{`Paso ${i + 1}: ${pasos[i].titulo}`}</title>
              <circle
                cx={x}
                cy={y}
                r={l.r + 9}
                className="fill-transparent stroke-[#E2AE5E] opacity-0 transition-opacity duration-200 group-hover:opacity-60 group-focus-visible:opacity-100"
                strokeWidth="2"
              />
              <circle
                cx={x}
                cy={y}
                r={l.r}
                fill={last ? '#D4963C' : '#FBF8F3'}
                className="transition-[r] duration-300 ease-out"
              />
              <text
                x={x}
                y={y + l.font * 0.36}
                textAnchor="middle"
                fontFamily="'Encode Sans Semi Condensed', sans-serif"
                fontWeight="800"
                fontSize={l.font + 1}
                fill="#3A2A4D"
              >
                {i + 1}
              </text>
              <text
                x={x + lab.dx}
                y={y + lab.dy}
                textAnchor={lab.anchor}
                fontFamily="'Encode Sans Semi Condensed', sans-serif"
                fontWeight="700"
                fontSize={l.font}
                fill="#FBF8F3"
                className="transition-colors group-hover:fill-[#F0C47F]"
              >
                {pasos[i].corto}
              </text>
            </a>
          )
        })}
      </svg>
    </nav>
  )
}
