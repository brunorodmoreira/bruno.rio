// Live clock in Rio's time zone, next to the coordinates in the hero.
const clock = document.querySelector<HTMLElement>('[data-rio-time]')

if (clock) {
  const format = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'America/Sao_Paulo',
  })
  const tick = () => {
    clock.textContent = `${format.format(new Date())} ${clock.dataset.label ?? ''}`
    clock.hidden = false
  }
  tick()
  // Tick on the minute so the clock never lags behind.
  setTimeout(
    () => {
      tick()
      setInterval(tick, 60_000)
    },
    60_000 - (Date.now() % 60_000),
  )
}
