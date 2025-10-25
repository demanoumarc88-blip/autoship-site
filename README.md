# AutoShip — Simple Professional Landing Site (static)

This is a simple, clean landing site for **AutoShip**, a car-shipping service.
It is a static site (HTML/CSS/JS) ready to upload to any static host (Render, Netlify, Vercel, etc.).

## What is included
- `index.html` — main page with Track form and Contact form
- `styles.css` — simple professional CSS
- `script.js` — minimal JS for demo track & contact behaviors

## How to deploy on Render (static)
1. Create a free account on https://render.com
2. From the dashboard: New -> Static Site
3. Upload the contents of this folder (or point to a Git repo)
4. Deploy — your site will be live within minutes.

## Notes
- The Track form and Contact form are demo-only. To make them work with your backend, connect them to your API endpoints:
  - Track: `GET /api/track/:tracking_number`
  - Contact: `POST /api/contact` (implement on your server)
- Contact email shown on the site: **autoship08@gmail.com**
- Contact phone shown: **+1 (479) 395-3207**
