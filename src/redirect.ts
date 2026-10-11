// Page.tsx inlines this function into <head> as `(${fn})()` so it runs before
// first paint, ahead of the bundled module script. That means it must be
// self-contained: no imports and no references to anything outside its body.
// The type checker won't catch a violation; it would throw in the browser.

/** Sends visitors on the English page to /pt/ when they prefer Portuguese. */
export function redirectToPreferredLanguage() {
  try {
    const saved = localStorage.getItem('bruno.rio:lang')
    const browserIsPortuguese = navigator.language.toLowerCase().startsWith('pt')
    if (saved === 'pt' || (!saved && browserIsPortuguese)) {
      location.replace(`/pt/${location.hash}`)
    }
  } catch {}
}
