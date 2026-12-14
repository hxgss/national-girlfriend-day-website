# National Girlfriend Day

A personal website I made for National Girlfriend Day. It has a short note,
interactive tiny gifts, a days-together counter, and tappable notes with
reasons I love you.

The original page is preserved in `gfday.html`. `index.html` opens it
automatically, so the site is available at the project root.

## Run locally

```powershell
npm start
```

Then open [http://localhost:4173](http://localhost:4173).

The included Node server has no dependencies to install. The design loads
Tailwind CSS, Lucide icons, and Google Fonts from their existing CDN links,
so an internet connection is required when viewing the page.

## Built with

- HTML and JavaScript
- Tailwind CSS and Lucide icons via CDN
- A small Node.js static file server (`server.mjs`)
