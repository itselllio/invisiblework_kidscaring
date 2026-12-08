// Small hand-drawn accents. All decorative, hidden from screen readers.
const ink = 'var(--color-ink)'

export function Star({ className = '', fill = 'var(--color-sun)' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        d="M24 4.5c1.6 7.6 4.3 12.3 7.8 14.6 3 2 7.4 2.8 12.2 3.3-5 1.6-9.3 3.6-11.6 6.5-2.5 3.2-3.5 8.2-4.4 14.6-2-6.3-4.2-10.9-7.4-13.4-3-2.3-7.5-3.3-15.1-4 6.8-1.8 11.4-4 13.9-7.4 2.3-3.2 3.4-7.8 4.6-14.2Z"
        fill={fill}
        stroke={ink}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Squiggle({ className = '', color = ink }) {
  return (
    <svg className={className} viewBox="0 0 120 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M3 14c8-12 14-12 20 0s13 12 19 0 13-12 19 0 13 12 19 0 13-12 19 0 10 8 18 2"
        stroke={color}
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function CrayonUnderline({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path
        d="M4 17C60 8 140 5 296 9"
        stroke="var(--color-coral)"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M14 21C90 14 170 12 286 16"
        stroke="var(--color-coral)"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
        opacity="0.75"
      />
    </svg>
  )
}

export function Sparkle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <path d="M16 3v8M16 21v8M3 16h8M21 16h8" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function Circle({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M20 4c9 0 16 6.5 16 15.5S29.5 36 20.5 36 4 29 4 20.5 10 5 21 5.5"
        stroke={ink}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}
