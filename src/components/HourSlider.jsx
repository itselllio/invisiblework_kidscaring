import { MAX_HOURS } from '../data.js'

const FILL = {
  'block-sky': 'var(--color-sky)',
  'block-sun': 'var(--color-sun)',
  'block-coral': 'var(--color-coral)',
  'block-mint': 'var(--color-mint)',
  'block-paper': '#d6cfe6',
}

export default function HourSlider({ category, value, onChange }) {
  const id = `hours-${category.id}`
  const pct = (value / MAX_HOURS) * 100
  const set = (v) => onChange(Math.max(0, Math.min(MAX_HOURS, v)))
  const unit = value === 1 ? 'hour' : 'hours'

  return (
    <div className="rounded-[1.75rem] border-2 border-ink bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <label htmlFor={id} className="flex items-start gap-3 font-display text-lg font-medium leading-snug">
          <span aria-hidden="true" className={`toy-block ${category.block} mt-1 h-5 w-7 shrink-0`} />
          {category.label}
        </label>
        <output
          htmlFor={id}
          aria-hidden="true"
          className="shrink-0 text-right font-display text-3xl font-semibold leading-none tabular-nums"
        >
          {value}
          <span className="block text-sm font-medium text-ink-soft">hrs / week</span>
        </output>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          className="btn btn-round"
          onClick={() => set(value - 1)}
          disabled={value <= 0}
          aria-label={`One less hour for ${category.label}`}
        >
          <span aria-hidden="true">&minus;</span>
        </button>
        <input
          id={id}
          type="range"
          min={0}
          max={MAX_HOURS}
          step={1}
          value={value}
          onChange={(e) => set(Number(e.target.value))}
          aria-valuetext={`${value} ${unit} per week`}
          className="range"
          style={{ '--fill': `${pct}%`, '--fill-color': FILL[category.block] }}
        />
        <button
          type="button"
          className="btn btn-round"
          onClick={() => set(value + 1)}
          disabled={value >= MAX_HOURS}
          aria-label={`One more hour for ${category.label}`}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
  )
}
