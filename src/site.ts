import './thozhil.ts'
import { documentCss, filingDueDates, formatINR, formatRate, HSN_STARTER, isoDate, localToday, monthName, parseDecimal, renderBlock, searchHsn, splitDate, stateName, STATES, stateTaxLabel, storagePath, type Block, type DocKind } from '../vendor/nidhi.js'
import { moveBlock } from '../vendor/nidhi.js'
import { bill, billHtml, START, template, type Choice } from './bill.ts'

const $ = <T extends Element = HTMLElement>(s: string): T => document.querySelector<T>(s)!
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, ease = 'cubic-bezier(.2,.8,.2,1)'
const make = (tag: string, cls = '', text = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = text; return e }

// ---- the bill that prints as you type ----
const choice: Choice = { ...START }, sheet = $('#bill'), states = $<HTMLSelectElement>('#state')
states.replaceChildren(...[...STATES].sort((a, b) => a.name.localeCompare(b.name)).map((s) => new Option(s.name, s.code, false, s.code === choice.state)))
function print(feed: boolean) {
  sheet.innerHTML = billHtml(choice)
  $('#tax').textContent = choice.state === '27' ? `Same state as the seller, so the bill splits GST into CGST and ${stateTaxLabel('27')}.` : `${stateName(choice.state)} is a different state from Maharashtra, so the bill uses IGST.`
  if (feed && !calm) sheet.animate([{ transform: 'translateY(-14%)' }, { transform: 'none' }], { duration: 480, easing: ease })
}
$('.press-panel').addEventListener('submit', (e) => e.preventDefault())
$<HTMLInputElement>('#item').addEventListener('input', (e) => { choice.item = (e.target as HTMLInputElement).value; print(false) })
$<HTMLInputElement>('#price').addEventListener('input', (e) => { const n = parseDecimal((e.target as HTMLInputElement).value || '0', 2); if (n !== null) { choice.pricePaise = n; print(false) } })
states.addEventListener('change', () => { choice.state = states.value; print(true) })
print(false)

// ---- drag the parts ----
let look = template(), picked = ''
const board = $('#board'), style = document.createElement('style'), sample = bill({ ...START, state: '27' }); document.head.append(style)
look.blocks = look.blocks.filter((b) => ['title', 'company', 'client', 'meta', 'items', 'totals', 'words', 'signature'].includes(b.type))
const paint = () => { style.textContent = documentCss(look) }
const NAMES: Partial<Record<Block['type'], string>> = { title: 'Title', company: 'Your company', client: 'Client', meta: 'Bill details', items: 'Items', totals: 'Totals', words: 'Amount in words', signature: 'Signature' }
function lay() {
  const before = new Map([...board.children].map((e) => [(e as HTMLElement).dataset.id, e.getBoundingClientRect()]))
  const nodes = new Map([...board.children].map((e) => [(e as HTMLElement).dataset.id, e as HTMLElement]))
  board.replaceChildren(...look.blocks.map((b, i) => {
    const li = nodes.get(b.id) ?? make('li', `b b-${b.type} s-${b.size} a-${b.align}`)
    if (!li.dataset.id) { li.dataset.id = b.id; li.draggable = true; li.tabIndex = 0; li.style.gridColumn = `span ${b.span}`; li.innerHTML = renderBlock(b, sample, {}, true); li.setAttribute('role', 'button') }
    li.setAttribute('aria-label', `${NAMES[b.type]}, part ${i + 1} of ${look.blocks.length}`); li.setAttribute('aria-pressed', String(b.id === picked)); return li
  }))
  if (!calm) for (const e of board.children) { const a = before.get((e as HTMLElement).dataset.id), b = e.getBoundingClientRect(); if (a && (a.x !== b.x || a.y !== b.y)) e.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px)` }, { transform: 'none' }], { duration: 420, easing: ease }) }
}
board.classList.add('doc', `t-${look.table}`); paint(); lay()
const choose = (id: string) => { picked = id; for (const e of board.children) e.setAttribute('aria-pressed', String((e as HTMLElement).dataset.id === id)) }
const shift = (by: number) => { if (!picked) choose(look.blocks[0]!.id); const i = look.blocks.findIndex((b) => b.id === picked), to = i + by; if (to < 0 || to >= look.blocks.length) return; look = { ...look, blocks: moveBlock(look.blocks, picked, by > 0 ? to + 1 : to) }; lay() }
$('#up').addEventListener('click', () => shift(-1)); $('#down').addEventListener('click', () => shift(1))
const part = (e: Event) => (e.target as HTMLElement).closest<HTMLElement>('#board > li')
board.addEventListener('click', (e) => { const p = part(e); if (p) choose(p.dataset.id!) })
board.addEventListener('keydown', (e) => { const p = part(e); if (!p) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(p.dataset.id!) } else if (e.altKey && /^Arrow(Up|Down)$/.test(e.key)) { e.preventDefault(); choose(p.dataset.id!); shift(e.key === 'ArrowUp' ? -1 : 1); p.focus() } })
let dragged = ''
board.addEventListener('dragstart', (e) => { const p = part(e); if (!p) return; dragged = p.dataset.id!; choose(dragged); e.dataTransfer!.effectAllowed = 'move'; e.dataTransfer!.setData('text/plain', 'part'); requestAnimationFrame(() => p.classList.add('lifted')) })
board.addEventListener('dragover', (e) => {
  if (!dragged) return; e.preventDefault(); const p = part(e); if (!p || p.dataset.id === dragged || p.getAnimations().length) return
  const r = p.getBoundingClientRect(), wide = r.width > board.clientWidth * .8, after = wide ? e.clientY > r.y + r.height / 2 : e.clientX > r.x + r.width / 2, at = look.blocks.findIndex((b) => b.id === p.dataset.id) + (after ? 1 : 0), next = moveBlock(look.blocks, dragged, at)
  if (next.some((b, i) => b.id !== look.blocks[i]!.id)) { look = { ...look, blocks: next }; lay() }
})
board.addEventListener('drop', (e) => e.preventDefault()); board.addEventListener('dragend', () => { dragged = ''; board.querySelector('.lifted')?.classList.remove('lifted') })
for (const [name, c] of [['Black', '#1a1a1a'], ['Blue', '#1d3f8f'], ['Brick', '#8f2f1b'], ['Purple', '#5b2a86']] as const) { const b = make('button') as HTMLButtonElement; b.type = 'button'; b.setAttribute('aria-label', name); b.style.setProperty('--dot', c); b.setAttribute('aria-pressed', String(c === look.accent)); b.addEventListener('click', () => { look = { ...look, accent: c }; paint(); for (const x of b.parentElement!.children) x.setAttribute('aria-pressed', String(x === b)) }); $('.swatches').append(b) }

// ---- bills fly into their folders as the page scrolls ----
const now = splitDate(localToday()), day = (m: number, d: number) => isoDate(now.y, now.m + m, d)
const BILLS: [DocKind, string, string][] = [['invoice', day(-1, 5), 'INV'], ['quotation', day(-1, 17), 'QT'], ['invoice', day(-1, 26), 'INV'], ['purchase_order', day(0, 3), 'PO'], ['invoice', day(0, 12), 'INV'], ['quotation', day(0, 20), 'QT']]
const pile = $('.pile'), folders = $('.folders')
const cards = BILLS.map(([kind, date, code], i) => {
  const [year, type, month, week] = storagePath(kind, date), li = make('li'), tab = make('span', 'folder')
  tab.append(make('b', '', week!.replace(/ \(.*/, '')), make('span', '', month!.slice(3)), make('small', '', type!)); li.append(tab); li.setAttribute('aria-label', `${year}, ${type}, ${month!.slice(3)}, ${week}`); folders.append(li)
  const card = make('div', 'slip'); card.ariaHidden = 'true'; card.append(make('b', '', `${code} ${String(i + 1).padStart(4, '0')}`), make('span', '', `${splitDate(date).d} ${monthName(splitDate(date).m)}`), make('i'), make('i'), make('i')); card.style.setProperty('--turn', `${[-7, 5, -3, 8, -5, 3][i]}deg`); pile.append(card)
  return { card, li, x: 0, y: 0 }
})
const filing = $('.filing')
function measure() { for (const c of cards) { c.card.style.transform = 'none'; const a = c.card.getBoundingClientRect(), b = c.li.getBoundingClientRect(); c.x = b.x + b.width / 2 - a.x - a.width / 2; c.y = b.y + b.height / 2 - a.y - a.height / 2 } scroll() }
function scroll() {
  const r = filing.getBoundingClientRect(), room = r.height - innerHeight, p = calm || room < 80 ? 1 : Math.min(1, Math.max(0, -r.top / room))
  cards.forEach((c, i) => { const k = Math.min(1, Math.max(0, (p * 1.12 - i * .13) / .28)), e = k * k * (3 - 2 * k), lift = Math.sin(e * Math.PI) * -70
    c.card.style.transform = `translate(${c.x * e}px,${c.y * e + lift}px) rotate(calc(var(--turn) * ${1 - e})) scale(${1 - e * .62})`; c.card.style.opacity = String(1 - Math.max(0, (e - .82) / .18)); c.li.classList.toggle('full', e > .9) })
}
let asked = false
addEventListener('scroll', () => { if (!asked) { asked = true; requestAnimationFrame(() => { asked = false; scroll() }) } }, { passive: true }); addEventListener('resize', measure); void document.fonts.ready.then(measure); measure()

// ---- payments ----
const invoices = [{ no: 'INV 0021', amount: 4_72_000_0, paid: true }, { no: 'INV 0034', amount: 1_18_000_0, paid: false }, { no: 'INV 0047', amount: 2_36_000_0, paid: false }]
let shownUnpaid = 0
function settle() {
  const billed = invoices.reduce((s, i) => s + i.amount, 0), paid = invoices.reduce((s, i) => s + (i.paid ? i.amount : 0), 0), to = billed - paid, from = shownUnpaid, t0 = performance.now(); shownUnpaid = to
  const tick = (t: number) => { const k = calm ? 1 : Math.min(1, (t - t0) / 500), v = Math.round((from + (to - from) * (1 - (1 - k) ** 3)) / 100) * 100; $('#unpaid').textContent = formatINR(v).replace('.00', ''); if (k < 1) requestAnimationFrame(tick) }
  tick(calm ? t0 + 500 : t0); $('#paid').textContent = `${formatINR(paid).replace('.00', '')} paid`; $('#billed').textContent = `${formatINR(billed).replace('.00', '')} billed`; $<HTMLElement>('.gauge i').style.transform = `scaleX(${paid / billed})`
}
for (const i of invoices) { const li = make('li'), b = make('button', 'button line') as HTMLButtonElement; b.type = 'button'; const show = () => { b.textContent = i.paid ? 'Paid' : 'Mark as paid'; b.setAttribute('aria-pressed', String(i.paid)); b.setAttribute('aria-label', `${i.no}: ${i.paid ? 'paid, press to undo' : 'mark as paid'}`); li.classList.toggle('paid', i.paid) }
  b.addEventListener('click', () => { i.paid = !i.paid; show(); settle() }); li.append(make('b', '', i.no), make('span', '', formatINR(i.amount).replace('.00', '')), b); show(); $('.invoices').append(li) }
settle()

// ---- real GST dates and the HSN finder ----
for (const f of filingDueDates({ today: localToday(), since: localToday(), frequency: 'monthly', stateCode: '27', aheadDays: 62 }).filter((f) => !f.optional).slice(0, 3)) { const d = splitDate(f.due), li = make('li'), t = make('time') as HTMLTimeElement; t.dateTime = f.due; t.append(make('b', '', String(d.d)), make('span', '', monthName(d.m))); const text = make('p'); text.append(make('b', '', f.form), make('span', '', `for ${f.period}`)); li.append(t, text); $('.dates').append(li) }
const hsn = $<HTMLInputElement>('#hsn'), find = () => { const r = searchHsn(hsn.value, HSN_STARTER, 4); $('.found').replaceChildren(...(r.length ? r.map((h) => { const li = make('li'); li.append(make('b', '', h.code), make('span', '', h.description), make('i', '', h.gstBp === null ? 'Rate varies' : `Usually ${formatRate(h.gstBp)}`)); return li }) : [make('li', 'none', hsn.value.trim() ? 'Not in this short list. The app has the full one.' : 'Type a product or service.')])) }
hsn.addEventListener('input', find); find()

// ---- app screens as tabs. Without this script all screens are simply shown. ----
const tour = $('.tour'), tabs = $('.tabs'), screens = [...tour.querySelectorAll('figure')]
const show = (n: number, focus = false) => screens.forEach((f, i) => { const b = tabs.children[i] as HTMLButtonElement, on = i === n; f.hidden = !on; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) { b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'nearest' }) } })
screens.forEach((f, i) => { const b = make('button', '', f.dataset.tab) as HTMLButtonElement; b.type = 'button'; b.id = `tab-${i}`; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', f.id); f.setAttribute('role', 'tabpanel'); f.setAttribute('aria-labelledby', b.id); b.addEventListener('click', () => show(i)); tabs.append(b) })
tabs.addEventListener('keydown', (e) => { const at = screens.findIndex((f) => !f.hidden), to = ({ ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: screens.length - 1 } as Record<string, number>)[e.key]; if (to === undefined) return; e.preventDefault(); show((to + screens.length) % screens.length, true) })
tour.classList.add('tabbed'); tabs.hidden = false; show(0); measure()

// ---- the tour video: "play this part" links work as on the Thozhil page, and the part that plays is marked ----
const video = $('#tour') as HTMLVideoElement, partLinks = [...document.querySelectorAll<HTMLAnchorElement>('.parts a')]
video.addEventListener('timeupdate', () => { const now = partLinks.findLast((a) => video.currentTime >= Number(a.dataset.from) - 0.1); for (const a of partLinks) if (a === now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current') })
