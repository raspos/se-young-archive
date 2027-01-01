// One set of same-tab links on desktop and in the compact menu.
(() => {
  const select = '.brewGate .brewSelect'
  function close(restore = false) {
    const trigger = document.querySelector(select+'[aria-expanded="true"]')
    if (!trigger) return
    trigger.setAttribute('aria-expanded', 'false')
    if (restore) trigger.focus()
  }
  document.addEventListener('click', event => {
    const trigger = event.target.closest(select)
    if (!trigger || trigger.getAttribute('aria-expanded') === 'true') return close()
    const menu = document.querySelector('header nav.open')
    if (menu) menu.parentElement.querySelector('.mobile-toggle')?.click()
    trigger.setAttribute('aria-expanded', 'true')
  })
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(true) })
  document.addEventListener('focusin', e => { if (!e.target.closest('.brewGate')) close() })
  window.addEventListener('pagehide', () => close())
  window.matchMedia('(max-width:1199px)').addEventListener('change', () => close())
})()
