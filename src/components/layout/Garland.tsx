const SWAG_WIDTH = 360
// Enough for a screen 2880 px wide, narrower ones show the middle
const SWAGS = [0, 1, 2, 3, 4, 5, 6, 7]
const BULBS_PER_SWAG = 8

const cable = SWAGS.map((swag) => {
  const x = swag * SWAG_WIDTH
  return `M${x} 10Q${x + SWAG_WIDTH / 2} 74 ${x + SWAG_WIDTH} 10`
}).join('')

const bulbs = SWAGS.flatMap((swag) =>
  Array.from({ length: BULBS_PER_SWAG }, (_, i) => {
    const t = (i + 0.5) / BULBS_PER_SWAG
    return {
      x: Math.round((swag + t) * SWAG_WIDTH),
      y: Math.round(17 + 128 * t * (1 - t)),
      delay: `${(((swag * 3 + i * 5) % 7) * 0.35).toFixed(2)}s`,
    }
  }),
)

export function Garland() {
  return (
    <svg
      viewBox={`0 0 ${SWAGS.length * SWAG_WIDTH} 74`}
      preserveAspectRatio="xMidYMin slice"
      className="block h-18.5 w-full"
      aria-hidden="true"
    >
      <path d={cable} className="fill-none stroke-garland stroke-2" />
      {bulbs.map(({ x, y, delay }) => (
        <g key={x} className="animate-twinkle" style={{ animationDelay: delay }}>
          <circle cx={x} cy={y} r="15" className="fill-primary/20" />
          <circle cx={x} cy={y} r="5" className="fill-primary-hover" />
        </g>
      ))}
    </svg>
  )
}
