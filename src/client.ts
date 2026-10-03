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
  setInterval(tick, 30_000)
}

// Remember an explicit language choice so / stops redirecting by browser language.
for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-set-lang]')) {
  link.addEventListener('click', () => {
    try {
      localStorage.setItem('bruno.rio:lang', link.dataset.setLang ?? 'en')
    } catch {}
  })
}
