// Saves public/share.jpg, the picture shown when someone shares the website. Run after `npm run build` and `npm run preview`.
import { join } from 'node:path'
import { chromium } from 'playwright-core'
const b = await chromium.launch({ channel: 'chrome' }), p = await b.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: 'light', reducedMotion: 'reduce' })
await p.goto('http://localhost:5193/'); await p.addStyleTag({ content: '.nav nav,.nav .button,.menu-button,.actions,.under,.press-panel{display:none!important}.nav{border:0}.hero{height:630px;min-height:0;padding-inline:56px;padding-top:80px}.nav{padding:28px 56px}.press-feed{height:560px}.press-note{display:none}' })
await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: join(import.meta.dirname, 'public/share.jpg'), type: 'jpeg', quality: 86 }); await b.close()
