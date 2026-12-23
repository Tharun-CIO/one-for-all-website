# One For All website

The website for two desktop apps for Mac and Windows:

- **Nidhi** makes GST quotations, purchase orders and invoices, and files every PDF by year, month and week.
- **Thozhil** shows a factory on one screen: machines, stops, OEE and dashboards you build by dragging charts.

![The Thozhil tour video](public/thozhil-tour.jpg)

This repository holds the website only. The apps are in private repositories.

## Pages

| Page | What it has |
|---|---|
| `index.html` | Nidhi: a bill that updates as you type, a tour video, app pictures, bill design by dragging, filing, payments, GST dates and HSN code search |
| `thozhil.html` | Thozhil: a 74-second tour video, and the same steps in words with buttons that play each part |
| `download.html` | Nidhi installers, install steps and SHA-256 codes |
| `help.html` | Short answers for everyday work in Nidhi |
| `privacy.html` | What the app and the website keep |
| `404.html` | Page not found |

The website works on phones and computers, in light and dark mode, and with reduced motion. It sets no cookies, has no tracking, and loads nothing from other websites. Pictures and videos show sample data.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open `http://localhost:5192`.

## Build it

```bash
npm run build
```

The finished website is in `dist/`. To look at it, run `npm run preview` and open `http://localhost:5193`.

With your web address, the build also adds the search and share tags and a sitemap:

```bash
SITE_URL=https://your-domain npm run build
```

## Put it online

1. Put the three Nidhi installers in a folder named `downloads/` before you build. The download page then shows their size and SHA-256 code. They are too big for this repository, so git ignores that folder. **Without them the download buttons lead nowhere.**
2. Build with your web address.
3. Upload what is in `dist/` to any static web host, and place the `downloads/` folder beside it.
4. Use HTTPS, and show `404.html` for missing pages.

The installer names are `Nidhi-<version>-mac-arm64.dmg`, `Nidhi-<version>-mac-x64.dmg` and `Nidhi-<version>-win-x64.exe`. The version comes from `package.json`.

## Test it

Build the website and start the preview, then run this in a second terminal. It needs Google Chrome and the installers in `downloads/`.

```bash
npm run check
```

It opens every page in several screen sizes, follows every link, plays both videos, and saves pictures in `check/`.

## Folders

| Folder | What it holds |
|---|---|
| `src/` | Styles and page scripts. `site.ts` is the home page, `thozhil.ts` the Thozhil page, `common.ts` runs on every page |
| `partials/` | Header, footer and head, shared by all pages |
| `public/` | Pictures, icon and videos |
| `vendor/` | Ready-made parts from the Nidhi app: bill drawing, GST rules and the logo. Made by a script, so do not edit them here |
| `vite.config.ts` | Puts the shared parts into each page and adds the share tags and security rules |

Built with [Vite](https://vite.dev) and TypeScript, with no other framework.

## Rights

No open source licence is given for this code, the Nidhi and Thozhil names, the logos, the pictures or the videos.

Other people's work used here:

- **Anek Latin** font by Ek Type, under the SIL Open Font License.
- `vendor/done.svg` is a recoloured picture from [unDraw](https://undraw.co) by Katerina Limpitsouni, under the [unDraw licence](https://undraw.co/license).
