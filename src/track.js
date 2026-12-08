// Tiny analytics helper. Today it only logs to the console.
// To plug in a real tool later, forward the event inside this function, e.g.
//   window.plausible?.(eventName, { props })
//   window.posthog?.capture(eventName, props)
// Never pass personal or health information in props.
const fired = new Set()

export function track(eventName, props = {}) {
  console.info('[track]', eventName, props)
}

// Fires an event at most once per page load.
export function trackOnce(eventName, props = {}) {
  if (fired.has(eventName)) return
  fired.add(eventName)
  track(eventName, props)
}
