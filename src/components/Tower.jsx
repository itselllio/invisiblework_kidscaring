import { useEffect, useRef } from 'react'
import { CATEGORIES } from '../data.js'
import { useInView } from '../hooks.js'

// A tower of toy blocks: one block per hour, stacked from the bottom up.
export default function Tower({
  hours,
  perRow = 5,
  blockW = 44,
  blockH = 20,
  gap = 4,
  minRows = 6,
  animate = true,
  radius = 6,
  className = '',
}) {
  const ref = useRef(null)
  // Blocks only appear once the tower scrolls into view, so the drop-in is seen.
  const seen = useInView(ref, { threshold: 0.15, once: true })
  const show = !animate || seen
  // Stagger only the first reveal; later blocks drop in right away.
  const revealed = useRef(false)
  useEffect(() => {
    if (show) revealed.current = true
  }, [show])

  const blocks = []
  CATEGORIES.forEach((c) => {
    for (let i = 0; i < (hours[c.id] || 0); i++) {
      blocks.push({ key: `${c.id}-${i}`, cls: c.block })
    }
  })
  const rows = Math.max(minRows, Math.ceil(blocks.length / perRow))
  const width = perRow * blockW + (perRow - 1) * gap
  const height = rows * blockH + (rows - 1) * gap

  const summary = CATEGORIES.filter((c) => hours[c.id] > 0)
    .map((c) => `${hours[c.id]} for ${c.label.toLowerCase()}`)
    .join(', ')

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div
        ref={ref}
        role="img"
        aria-label={
          blocks.length
            ? `A tower of ${blocks.length} blocks, one for each hour: ${summary}.`
            : 'An empty tower. Move a slider to add blocks.'
        }
        className="flex flex-wrap-reverse content-start justify-center"
        style={{ width, minHeight: height, gap }}
      >
        {show &&
          blocks.map((b, i) => (
            <div
              key={b.key}
              className={`toy-block ${b.cls} ${animate ? 'block-drop' : ''}`}
              style={{
                width: blockW,
                height: blockH,
                borderRadius: radius,
                animationDelay: animate && !revealed.current ? `${Math.min(i, 40) * 25}ms` : undefined,
              }}
            />
          ))}
      </div>
      <div
        aria-hidden="true"
        className="mt-1 h-2.5 rounded-full bg-ink"
        style={{ width: width + 28 }}
      />
    </div>
  )
}
