import { addDays, calcDocument, localToday, renderBody, sampleDocument, starterTemplates, type PrintDocument, type Template } from '../vendor/nidhi.js'

export interface Choice { item: string; pricePaise: number; state: string }
export const START: Choice = { item: 'Wooden study table', pricePaise: 1_850_000, state: '29' }
const HOME = '27'
/** The same code that prints bills in the app. */
export function bill(c: Choice): PrintDocument {
  const date = localToday(), s = sampleDocument('invoice'), lines = [{ ...s.lines[0]!, description: c.item || 'Your item', hsn: '9403', unit: 'NOS', qtyMilli: 1000, pricePaise: c.pricePaise, discountBp: 0, gstBp: 1800 }]
  return { ...s, date, dueDate: addDays(date, 15), reference: '', lines, placeOfSupply: c.state, terms: 'Please pay by the due date.',
    company: { ...s.company, name: 'Your company', address: '14, Laxmi Road', city: 'Pune', pincode: '411030', stateCode: HOME, gstin: '27AAPFU0939F1ZV', phone: '', email: '' },
    party: { ...s.party, name: 'Your client', address: '', city: '', pincode: '', gstin: '', phone: '', email: '', shipTo: '', stateCode: c.state },
    totals: calcDocument({ kind: 'invoice', lines, sellerState: HOME, placeOfSupply: c.state, gstRegistered: true, roundOff: true }) }
}
export const template = (): Template => { const t = starterTemplates()[0]!; return { ...t, blocks: t.blocks.filter((b) => !['logo', 'bank', 'notes', 'shipTo', 'seal'].includes(b.type)).map((b) => ({ ...b, span: ({ company: 7, title: 5, signature: 12 } as Partial<Record<typeof b.type, number>>)[b.type] ?? b.span })) } }
export function billHtml(c: Choice): string { const { css, html } = renderBody(bill(c), template(), {}); return `<style>${css}</style>${html}` }
