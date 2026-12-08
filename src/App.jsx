import { forwardRef, useEffect, useRef, useState } from 'react'
import { toPng } from 'html-to-image'
import { CATEGORIES, DEFAULT_HOURS, getTopCategory, getTotals } from './data.js'
import { useCountUp, useInView } from './hooks.js'
import { track, trackOnce } from './track.js'
import HourSlider from './components/HourSlider.jsx'
import Tower from './components/Tower.jsx'
import ShareCard from './components/ShareCard.jsx'
import { Circle, CrayonUnderline, Sparkle, Squiggle, Star } from './components/Doodles.jsx'

const FLORENCE_URL = 'https://florence.care'

export default function App() {
  const [hours, setHours] = useState(DEFAULT_HOURS)
  const totals = getTotals(hours)
  const started = useRef(false)

  const setCategory = (id, value) => {
    if (!started.current) {
      started.current = true
      trackOnce('calculator_started')
    }
    setHours((h) => ({ ...h, [id]: value }))
  }

  // "Completed" = the person interacted, then reached their result.
  const resultRef = useRef(null)
  const resultInView = useInView(resultRef, { threshold: 0.35 })
  useEffect(() => {
    if (resultInView && started.current) {
      trackOnce('calculator_completed', { weekly_hours: totals.weekly })
    }
  }, [resultInView, totals.weekly])

  const calcRef = useRef(null)
  const calcInView = useInView(calcRef, { threshold: 0.05 })

  return (
    <>
      <a
        href="#calculator"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold"
      >
        Skip to the calculator
      </a>
      <Hero />
      <main>
        <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <Calculator ref={calcRef} hours={hours} onChange={setCategory} />
          <Result ref={resultRef} hours={hours} totals={totals} />
        </div>
        <NextStep hours={hours} />
        <MeetFlorence />
        <Share hours={hours} totals={totals} />
        <ForTheTeam />
      </main>
      <Footer />
      <MobileTotalBar show={calcInView && !resultInView} weekly={totals.weekly} />
    </>
  )
}

/* ---------------- 1. Hero ---------------- */
function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 pt-5">
        <p className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold sm:text-sm">
          <span aria-hidden="true" className="hidden h-2.5 w-2.5 rounded-full bg-coral sm:block" />
          Independent concept, not affiliated with Florence.
        </p>
      </div>
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-14 pt-10 md:grid-cols-[1.4fr_1fr] md:pb-24 md:pt-16">
        <div>
          <h1 className="font-display text-[2.6rem] font-semibold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
            The{' '}
            <span className="relative inline-block">
              invisible
              <CrayonUnderline className="absolute -bottom-2 left-0 h-4 w-full sm:-bottom-3 sm:h-5" />
            </span>{' '}
            work of caring for your kid
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft sm:text-xl">
            Behind every care journey are hours of work nobody sees. How many hours is yours?
          </p>
          <a href="#calculator" className="btn btn-sun mt-8">
            Count my hours
            <span aria-hidden="true">&darr;</span>
          </a>
        </div>
        <HeroBlocks />
      </div>
    </header>
  )
}

function HeroBlocks() {
  // Decorative: a little stack of oversized blocks with doodles.
  const rows = [
    ['block-coral'],
    ['block-sky', 'block-mint'],
    ['block-sun', 'block-paper', 'block-sky'],
  ]
  return (
    <div aria-hidden="true" className="relative mx-auto flex h-48 w-64 flex-col items-center justify-end sm:h-64 sm:w-80">
      <Star className="wiggle absolute -top-1 left-2 h-12 w-12 sm:h-14 sm:w-14" />
      <Sparkle className="absolute right-2 top-6 h-7 w-7" />
      <Circle className="absolute -right-1 bottom-16 h-8 w-8 opacity-80" />
      {rows.map((row, r) => (
        <div key={r} className="flex gap-1.5" style={{ marginTop: r ? 6 : 0 }}>
          {row.map((cls, i) => (
            <div
              key={i}
              className={`toy-block block-drop ${cls} h-12 w-20 sm:h-14 sm:w-24`}
              style={{ animationDelay: `${(2 - r) * 140 + i * 70}ms`, borderRadius: 10 }}
            />
          ))}
        </div>
      ))}
      <div className="mt-1.5 h-2.5 w-full rounded-full bg-ink" />
    </div>
  )
}

/* ---------------- 2. Calculator ---------------- */

function SectionTag({ n, children }) {
  return (
    <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-ink-soft">
      <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-white text-ink">{n}</span>
      {children}
    </p>
  )
}

const Calculator = forwardRef(function Calculator({ hours, onChange }, ref) {
  return (
    <section ref={ref} id="calculator" aria-labelledby="calc-title" className="scroll-mt-6 pt-4">
      <SectionTag n="1">Count</SectionTag>
      <h2 id="calc-title" className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
        In a normal week, how many hours go to…
      </h2>
      <p className="mt-2 text-ink-soft">
        A rough guess is fine. One block on your tower is one hour.
      </p>
      <div className="mt-6 space-y-4">
        {CATEGORIES.map((c) => (
          <HourSlider key={c.id} category={c} value={hours[c.id]} onChange={(v) => onChange(c.id, v)} />
        ))}
      </div>
    </section>
  )
})

/* ---------------- 3. Result ---------------- */
const Result = forwardRef(function Result({ hours, totals }, ref) {
  const weekly = useCountUp(totals.weekly)
  const yearly = useCountUp(totals.yearly)
  const weeks = useCountUp(totals.workWeeks)

  // Screen readers get one calm update after the person stops moving a slider.
  const [announce, setAnnounce] = useState('')
  useEffect(() => {
    const t = setTimeout(() => {
      setAnnounce(
        `${totals.weekly} hours a week. ${totals.yearly.toLocaleString('en-US')} hours a year. ` +
          `That equals ${totals.workWeeks} full 40-hour work weeks a year.`,
      )
    }, 700)
    return () => clearTimeout(t)
  }, [totals.weekly, totals.yearly, totals.workWeeks])

  return (
    <section ref={ref} id="result" aria-labelledby="result-title" className="scroll-mt-6 lg:pt-4">
      <div className="lg:sticky lg:top-6">
        <SectionTag n="2">See it</SectionTag>
        <h2 id="result-title" className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
          Your tower of invisible work
        </h2>
        <p className="sr-only" aria-live="polite">{announce}</p>

        <div className="relative mt-6 rounded-[2rem] border-2 border-ink bg-white px-4 pb-5 pt-8 sm:px-6">
          <Star className="absolute -right-3 -top-4 h-10 w-10" fill="var(--color-mint)" />
          <Tower hours={hours} minRows={4} />
          <ul className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm font-semibold" aria-label="Block colors">
            {CATEGORIES.map((c) => (
              <li key={c.id} className="flex items-center gap-1.5">
                <span aria-hidden="true" className={`toy-block ${c.block} h-3.5 w-5`} style={{ borderRadius: 4 }} />
                {c.legend}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3" aria-hidden="true">
          <Stat value={Math.round(weekly)} label="hours per week" bg="bg-sun" />
          <Stat value={Math.round(yearly).toLocaleString('en-US')} label="hours per year" bg="bg-sky" />
          <Stat value={weeks.toFixed(1)} label="full 40-hour work weeks a year" bg="bg-mint" />
        </div>

        <p className="mt-5 font-display text-xl font-medium leading-snug sm:text-2xl">
          {totals.weekly === 0
            ? 'Move a slider to start building your tower.'
            : <>That's a second job. <span className="relative inline-block">You shouldn't have to do it alone.<Squiggle className="absolute -bottom-2.5 left-0 h-2.5 w-24" color="var(--color-coral)" /></span></>}
        </p>
      </div>
    </section>
  )
})

function Stat({ value, label, bg }) {
  return (
    <div className={`rounded-3xl border-2 border-ink ${bg} px-2 py-3 text-center sm:px-3 sm:py-4`}>
      <p className="font-display text-[1.65rem] font-semibold leading-none tabular-nums sm:text-4xl">{value}</p>
      <p className="mt-1.5 text-xs font-bold leading-tight sm:text-sm">{label}</p>
    </div>
  )
}

/* ---------------- 4. Next small step ---------------- */
function NextStep({ hours }) {
  const top = getTopCategory(hours)
  const [done, setDone] = useState({})
  const total = CATEGORIES.reduce((s, c) => s + hours[c.id], 0)

  return (
    <section aria-labelledby="step-title" className="mx-auto mt-20 max-w-6xl px-5 sm:mt-28">
      <div className="relative rounded-[2rem] border-2 border-ink bg-cream-deep p-6 sm:p-10">
        <Squiggle className="absolute -top-3 right-8 h-6 w-28 rotate-3" color="var(--color-mint)" />
        <SectionTag n="3">Your next small step</SectionTag>
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:items-start">
          <div>
            <h2 id="step-title" className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
              {total === 0 ? 'Pick one small thing' : 'Start with what takes the most time'}
            </h2>
            <p className="mt-3 text-lg text-ink-soft">
              {total === 0 ? (
                <>Add your hours above and we will suggest a place to start.</>
              ) : (
                <>
                  Your biggest block is <strong className="text-ink">{top.short}</strong>. Here are three
                  small habits that can make it a little lighter.
                </>
              )}
            </p>
          </div>
          <ul className="space-y-3" aria-label={`Checklist for ${top.short}`}>
            {top.tips.map((tip, i) => {
              const id = `tip-${top.id}-${i}`
              return (
                <li key={id}>
                  <label
                    htmlFor={id}
                    className="flex cursor-pointer items-start gap-3 rounded-2xl border-2 border-ink bg-white p-4 text-lg leading-snug has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-focus"
                  >
                    <input
                      id={id}
                      type="checkbox"
                      checked={!!done[id]}
                      onChange={(e) => setDone((d) => ({ ...d, [id]: e.target.checked }))}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`toy-block ${top.block} mt-0.5 grid h-7 w-7 shrink-0 place-items-center text-base font-black`}
                    >
                      {done[id] ? '✓' : ''}
                    </span>
                    <span className={done[id] ? 'text-ink-soft line-through' : ''}>{tip}</span>
                  </label>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---------------- 5. Meet Florence ---------------- */
function MeetFlorence() {
  return (
    <section aria-labelledby="florence-title" className="mx-auto mt-6 max-w-6xl px-5">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-cream sm:p-10">
        <Star className="absolute -right-2 bottom-4 h-16 w-16 rotate-12 opacity-90 lg:hidden" fill="var(--color-coral)" />
        <div aria-hidden="true" className="absolute right-12 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-1.5 lg:flex">
          <Star className="wiggle mb-1 h-12 w-12" fill="var(--color-coral)" />
          <div className="toy-block block-mint h-12 w-24" style={{ borderColor: 'var(--color-cream)', borderRadius: 10 }} />
          <div className="flex gap-1.5">
            <div className="toy-block block-sky h-12 w-24" style={{ borderColor: 'var(--color-cream)', borderRadius: 10 }} />
            <div className="toy-block block-sun h-12 w-24" style={{ borderColor: 'var(--color-cream)', borderRadius: 10 }} />
          </div>
        </div>
        <p className="mb-3 font-display text-sm font-semibold uppercase tracking-wider text-sun">Meet Florence</p>
        <h2 id="florence-title" className="max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
          A companion for the work behind the care
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/90">
          Florence is an AI companion for families of children with disabilities. It helps you keep track of
          appointments, forms, benefits and appeals, so you do not have to hold it all in your head.
        </p>
        <a
          href={FLORENCE_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('cta_clicked', { destination: 'florence.care' })}
          className="btn btn-sun mt-7 focus-visible:outline-sun"
        >
          See how Florence helps
          <span aria-hidden="true">&rarr;</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </section>
  )
}

/* ---------------- 6. Share ---------------- */
function Share({ hours, totals }) {
  const cardRef = useRef(null)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [manualText, setManualText] = useState('')

  const download = async () => {
    if (!cardRef.current) return
    setBusy(true)
    setStatus('')
    try {
      const dataUrl = await toPng(cardRef.current, { pixelRatio: 1080 / 320, cacheBust: true, backgroundColor: '#fff8ec' })
      const a = document.createElement('a')
      a.href = dataUrl
      a.download = 'my-invisible-work.png'
      a.click()
      track('card_downloaded')
      setStatus('Your card is downloading.')
    } catch (err) {
      console.error(err)
      setStatus('Sorry, the card could not be made. Try again in a moment.')
    } finally {
      setBusy(false)
    }
  }

  const copy = async () => {
    const text =
      `My invisible care work: ${totals.weekly} hours a week. ` +
      `That's ${totals.yearly.toLocaleString('en-US')} hours a year, or ${totals.workWeeks} full 40-hour work weeks. ` +
      `How many hours is yours? ${window.location.href.split('#')[0]}`
    let ok = false
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
        ok = true
      }
    } catch {
      // Some browsers block the Clipboard API. Fall back below.
    }
    if (!ok) ok = legacyCopy(text)
    if (ok) {
      setManualText('')
      track('results_copied')
      setStatus('Copied. Paste it anywhere you like.')
    } else {
      setManualText(text)
      setStatus('Your browser blocked copying. Select the text below and copy it.')
    }
  }

  return (
    <section aria-labelledby="share-title" className="mx-auto mt-20 max-w-6xl px-5 sm:mt-28">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <SectionTag n="4">Share</SectionTag>
          <h2 id="share-title" className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Let someone see the work
          </h2>
          <p className="mt-3 text-lg text-ink-soft">
            Send your tower to a partner, a friend or a parent group. The card only shows your hours.
            No names, no details about your child.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" className="btn btn-sun" onClick={download} disabled={busy}>
              {busy ? 'Making your card…' : 'Download my card'}
            </button>
            <button type="button" className="btn btn-white" onClick={copy}>
              Copy my results
            </button>
          </div>
          <p className="mt-4 min-h-6 font-semibold" role="status">{status}</p>
          {manualText && (
            <label className="mt-2 block">
              <span className="sr-only">Your results text</span>
              <textarea
                readOnly
                value={manualText}
                onFocus={(e) => e.target.select()}
                rows={4}
                className="w-full rounded-2xl border-2 border-ink bg-white p-3 text-base"
              />
            </label>
          )}
        </div>
        <figure className="flex flex-col items-center">
          <div className="rotate-[-2deg]">
            <ShareCard ref={cardRef} hours={hours} weekly={totals.weekly} yearly={totals.yearly} />
          </div>
          <figcaption className="mt-4 text-sm font-semibold text-ink-soft">Preview of your card</figcaption>
        </figure>
      </div>
    </section>
  )
}

function legacyCopy(text) {
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

/* ---------------- 7. For the Florence team ---------------- */
const FUNNEL = [
  {
    title: 'Hook',
    body: 'A short Reel or TikTok: "I added up every hour of my kid\'s care work in one week." Ends with "Count yours."',
    bg: 'bg-coral',
  },
  {
    title: 'Calculator',
    body: 'Five sliders, about 30 seconds. The tower turns a vague feeling into a number you can see.',
    bg: 'bg-sun',
  },
  {
    title: 'Shareable card',
    body: 'Parents post their tower to stories and parent groups. Each share is a new hook, made by a parent, for parents.',
    bg: 'bg-sky',
  },
  {
    title: 'CTA to Florence',
    body: 'Right after the result, one calm button: "See how Florence helps."',
    bg: 'bg-mint',
  },
]

const METRICS = [
  ['Calculator start rate', 'Visitors who move any slider, divided by page visitors', 'calculator_started'],
  ['Completion rate', 'Starters who reach their result, divided by starters', 'calculator_completed'],
  ['Share rate', 'Card downloads plus copies, divided by completers', 'card_downloaded, results_copied'],
  ['CTA click rate', '"See how Florence helps" clicks, divided by completers', 'cta_clicked'],
]

function ForTheTeam() {
  return (
    <section aria-label="For the Florence team" className="mx-auto mt-20 max-w-6xl px-5 sm:mt-28">
      <details className="group rounded-[2rem] border-2 border-dashed border-ink bg-white">
        <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-[2rem] p-6 sm:p-8">
          <span>
            <span className="block font-display text-sm font-semibold uppercase tracking-wider text-ink-soft">
              Behind the scenes
            </span>
            <span className="mt-1 block font-display text-2xl font-semibold sm:text-3xl">
              For the Florence team: the growth idea
            </span>
          </span>
          <span
            aria-hidden="true"
            className="chev grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun text-xl transition-transform"
          >
            &darr;
          </span>
        </summary>

        <div className="space-y-10 px-6 pb-8 sm:px-8">
          <div>
            <h3 className="font-display text-xl font-semibold">The funnel</h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {FUNNEL.map((f, i) => (
                <li key={f.title} className={`rounded-2xl border-2 border-ink ${f.bg} p-4`}>
                  <span className="font-display text-sm font-semibold">Step {i + 1}</span>
                  <span className="block font-display text-lg font-semibold">{f.title}</span>
                  <span className="mt-1 block text-[15px] leading-snug">{f.body}</span>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold">Hypothesis</h3>
            <p className="mt-2 max-w-3xl text-lg leading-relaxed">
              Care work for a child with a disability is rarely counted. If parents can see their hours as one
              clear number and a tower they can share, they will pass it on to other parents. That warm, parent to
              parent reach should bring more people to Florence, at a lower cost per visit, than a standard
              product ad.
            </p>
            <p className="mt-3 max-w-3xl text-ink-soft">
              First test: post the hook video organically, then run a small paid test against a standard product
              ad. Compare share rate and cost per Florence visit.
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl font-semibold">What I would track</h3>
            <div className="mt-3 overflow-x-auto rounded-2xl border-2 border-ink">
              <table className="w-full min-w-[560px] text-left text-[15px]">
                <thead className="bg-cream-deep font-display">
                  <tr>
                    <th scope="col" className="p-3 font-semibold">Metric</th>
                    <th scope="col" className="p-3 font-semibold">How it is measured</th>
                    <th scope="col" className="p-3 font-semibold">Event</th>
                  </tr>
                </thead>
                <tbody>
                  {METRICS.map(([m, how, ev]) => (
                    <tr key={m} className="border-t-2 border-ink/10">
                      <th scope="row" className="p-3 font-bold">{m}</th>
                      <td className="p-3">{how}</td>
                      <td className="p-3"><code className="rounded bg-cream px-1.5 py-0.5 text-sm">{ev}</code></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              In this prototype, events only log to the browser console. No personal or health information is
              sent anywhere.
            </p>
          </div>
        </div>
      </details>
    </section>
  )
}

/* ---------------- 8. Footer ---------------- */
function Footer() {
  return (
    <footer className="mx-auto mt-16 max-w-6xl px-5 pb-28 lg:pb-12">
      <div className="flex flex-col gap-4 border-t-2 border-ink pt-6 text-sm text-ink-soft sm:flex-row sm:items-start sm:justify-between">
        <p className="max-w-2xl">
          Illustrative prototype. Numbers are self-reported estimates, not Florence time savings. No personal or
          health information is collected or stored.
        </p>
        <p className="shrink-0 font-semibold">Independent concept, not affiliated with Florence.</p>
      </div>
    </footer>
  )
}

/* ---------------- Mobile helper ---------------- */
function MobileTotalBar({ show, weekly }) {
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 p-3 transition-transform duration-200 lg:hidden ${
        show ? 'translate-y-0' : 'pointer-events-none translate-y-[120%]'
      }`}
      aria-hidden={!show}
    >
      <a
        href="#result"
        tabIndex={show ? 0 : -1}
        className="mx-auto flex max-w-md items-center justify-between gap-3 rounded-full border-2 border-ink bg-white py-2 pl-5 pr-2 shadow-[0_4px_0_var(--color-ink)]"
      >
        <span className="font-display text-lg font-semibold">
          <span className="tabular-nums">{weekly}</span> hours a week
        </span>
        <span className="rounded-full bg-sun px-4 py-2 font-display font-semibold">
          See my tower <span aria-hidden="true">&darr;</span>
        </span>
      </a>
    </div>
  )
}
