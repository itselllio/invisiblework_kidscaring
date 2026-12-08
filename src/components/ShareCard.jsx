import { forwardRef } from 'react'
import Tower from './Tower.jsx'
import { Star, Squiggle } from './Doodles.jsx'

// The downloadable result card. Only hours, no personal data.
// Rendered at 320 x 400 CSS px and exported at 1080 x 1350.
const ShareCard = forwardRef(function ShareCard({ hours, weekly, yearly }, ref) {
  return (
    <div
      ref={ref}
      className="relative flex flex-col overflow-hidden rounded-[28px] border-2 border-ink bg-cream p-6"
      style={{ width: 320, height: 400 }}
    >
      <Star className="absolute right-5 top-5 h-9 w-9" />
      <p className="font-display text-sm font-semibold uppercase tracking-wider text-ink-soft">
        My invisible work
      </p>
      <p className="mt-1 font-display text-[2.6rem] font-semibold leading-none tabular-nums">
        {weekly} <span className="text-2xl">hours</span>
      </p>
      <p className="font-display text-lg font-medium">a week of care work nobody sees</p>
      <Squiggle className="mt-1 h-3 w-20" color="var(--color-coral)" />
      <div className="flex flex-1 items-end justify-center pb-3">
        <Tower hours={hours} perRow={10} blockW={22} blockH={12} gap={3} minRows={3} radius={3} animate={false} />
      </div>
      <p className="text-center font-display text-base font-semibold">
        <span className="tabular-nums">{yearly.toLocaleString('en-US')}</span> hours a year
      </p>
      <div className="mt-3 rounded-2xl bg-sun px-3 py-2 text-center font-display text-base font-semibold">
        How many hours is yours?
      </div>
      <p className="mt-2 text-center text-[10px] font-semibold text-ink-soft">
        Independent concept, not affiliated with Florence.
      </p>
    </div>
  )
})

export default ShareCard
