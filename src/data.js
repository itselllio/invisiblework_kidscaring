// Each category is one kind of invisible work. One block = one hour a week.
// Tips are general, practical habits. No eligibility rules, no medical advice.
export const MAX_HOURS = 20

export const CATEGORIES = [
  {
    id: 'appointments',
    label: 'Doctor and therapy appointments',
    short: 'appointments',
    legend: 'Appointments',
    defaultHours: 3,
    block: 'block-sky',
    tips: [
      'Keep one calendar just for care appointments.',
      'Write your questions down before each visit.',
      'After each visit, note the next step and who to call.',
    ],
  },
  {
    id: 'paperwork',
    label: 'Forms and paperwork',
    short: 'forms and paperwork',
    legend: 'Paperwork',
    defaultHours: 4,
    block: 'block-sun',
    tips: [
      'Keep one folder for every form, paper or digital.',
      'Write down the date you send each form.',
      'Save every confirmation number in one place.',
    ],
  },
  {
    id: 'school',
    label: 'School meetings and IEP prep',
    short: 'school meetings and IEP prep',
    legend: 'School and IEP',
    defaultHours: 2,
    block: 'block-coral',
    tips: [
      'Keep past IEPs, reports and notes in one binder.',
      'Send your questions to the team before the meeting.',
      'Ask for a short written summary after each meeting.',
    ],
  },
  {
    id: 'benefits',
    label: 'Researching benefits and resources',
    short: 'researching benefits and resources',
    legend: 'Benefits research',
    defaultHours: 3,
    block: 'block-mint',
    tips: [
      'Keep one running list of programs you have looked into.',
      'Write down who you talked to, when, and what they said.',
      'Ask your care team or a local family resource center where to start.',
    ],
  },
  {
    id: 'calls',
    label: 'Calls, emails and follow-ups',
    short: 'calls, emails and follow-ups',
    legend: 'Calls and emails',
    defaultHours: 2,
    block: 'block-paper',
    tips: [
      'Keep a simple call log: date, name and what they said.',
      'Ask for a reference number on every call.',
      'Set a reminder to follow up if you do not hear back in a week.',
    ],
  },
]

export const DEFAULT_HOURS = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c.defaultHours]),
)

export function getTotals(hours) {
  const weekly = CATEGORIES.reduce((sum, c) => sum + (hours[c.id] || 0), 0)
  const yearly = weekly * 52
  const workWeeks = Math.round((yearly / 40) * 10) / 10
  return { weekly, yearly, workWeeks }
}

// Biggest category; ties go to the one listed first.
export function getTopCategory(hours) {
  return CATEGORIES.reduce((top, c) =>
    (hours[c.id] || 0) > (hours[top.id] || 0) ? c : top,
  )
}
