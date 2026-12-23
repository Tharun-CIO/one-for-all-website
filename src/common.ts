// Shared by every page: the phone menu, the current page in the menu, and the right download for each computer.
const agent = navigator.userAgent, phone = /Android|iPhone|iPad|Mobile/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1), windows = /Windows/.test(agent)
const menu = document.getElementById('menu')!
menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) menu.hidePopover() })
matchMedia('(min-width: 941px)').addEventListener('change', (e) => { if (e.matches && menu.matches(':popover-open')) menu.hidePopover() })
const here = location.pathname.split('/').pop() || 'index.html'
for (const a of document.querySelectorAll<HTMLAnchorElement>('.nav nav a, .menu a')) if (!a.hash && a.pathname.endsWith(`/${here}`)) a.setAttribute('aria-current', 'page')

/** Phones cannot open the installers, so they get a way to send the link to a computer. */
async function share(status: HTMLElement) {
  const url = new URL('./download.html', document.baseURI).href
  if (navigator.share) { try { await navigator.share({ title: 'Download Nidhi', url }); return } catch (e) { if ((e as Error).name === 'AbortError') return } }
  try { await navigator.clipboard.writeText(url); status.textContent = 'Link copied. Open it on your computer.' } catch { status.textContent = `Open this on your computer: ${url}` }
}
for (const box of document.querySelectorAll<HTMLElement>('[data-downloads]')) {
  const [mac, win] = [...box.children]
  if (phone) {
    const b = document.createElement('button'), note = document.createElement('p'); b.className = 'button'; b.type = 'button'; b.textContent = 'Send the link to my computer'; note.className = 'phone-status'; note.setAttribute('role', 'status'); note.textContent = 'Nidhi runs on Mac and Windows.'
    b.addEventListener('click', () => void share(note)); box.replaceChildren(b, note)
  } else if (windows) { mac!.classList.add('line'); win!.classList.remove('line'); box.prepend(win!) }
}
const note = document.querySelector<HTMLElement>('.phone-note')
if (note && phone) { note.hidden = false; note.querySelector('button')!.addEventListener('click', () => void share(note.querySelector('[role=status]')!)) }
// A browser cannot tell an Apple chip from an Intel one, so Mac visitors are shown the newer kind first and told how to check.
if (!phone) document.querySelector(`[data-os="${windows ? 'win' : 'mac'}"]`)?.classList.add('mine')
