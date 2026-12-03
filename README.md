# Kala Seduh — Zero-Backend Digital Cafe Menu & WhatsApp Ordering

A lightweight, editorial-style digital menu, WhatsApp ordering web app, and printable table QR generator built for independent cafes and F&B businesses. Designed to eliminate recurring SaaS fees by using **Google Sheets as a live CMS**, **GitHub Pages** for $0/month hosting, and **WhatsApp** for order fulfillment.

## Live Demo

* **Customer Menu (Manual Table / Takeaway):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/](https://illanamonroe2-dev.github.io/demo-kala-seduh/)
* **Table QR Simulation (Auto-detect Table 04):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04](https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04)
* **Table QR Generator (Staff Tool):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/qr.html](https://illanamonroe2-dev.github.io/demo-kala-seduh/qr.html)

## Preview

| Desktop Menu | Order Drawer | Table QR Generator |
| :---: | :---: | :---: |
| ![Desktop Menu](assets/desktop.png) | ![Order Drawer](assets/mobile-drawer.png) | ![Table QR Generator](assets/qr-generator.png) |

## Key Features

* **Google Sheets as a Live CMS:** Manage 30+ menu items, categories, prices, descriptions, and real-time stock status (`tersedia` / `habis`) directly from a spreadsheet—no backend server or admin dashboard required.
* **Automatic Category Grouping & Filtering:** Dynamically generates category navigation tabs and groups items cleanly by section (*Signature*, *Kopi*, *Non-Kopi*, *Mocktail*, *Cemilan*, *Makanan Berat*).
* **Smart Stock Locking:** Switching an item's status to `habis` automatically dims the entry, marks it *Habis hari ini*, and disables ordering.
* **Automatic QR Table Detection:** Reads `?meja=XX` query parameters via `URLSearchParams` to pre-fill the customer's table number upon scanning a table QR code.
* **Built-In Table QR Generator (`qr.html`):** Dedicated staff page to generate numbered table QR cards in batch, download individual PNG files, or print directly to PDF in a clean 3-column print layout (`@media print`).
* **Print-Inspired Editorial UI:** Single-column layout (*Newsreader* + *Plus Jakarta Sans*) with progressive quantity controls (`+` expands into `− qty +`), a floating order bar, and a slide-over order drawer that adapts into a bottom sheet on mobile.
* **Structured WhatsApp Ordering:** Compiles selected items, quantities, subtotals, table number, customer name, and optional bar notes (e.g., *less sugar*, *ice on the side*) into a formatted WhatsApp message with a collapsible text preview.

## Tech Stack

* **Frontend:** Vanilla HTML5, CSS3 (Custom Properties, Flexbox, Grid, Print Styles), ES6 JavaScript
* **Data Source:** Google Sheets published as CSV via `fetch()` + custom CSV parser with local fallback
* **QR Generation:** Client-side `qrcodejs` with CDN fallback
* **Hosting:** GitHub Pages (Static, $0/month)

## Project Structure

```text
demo-kala-seduh/
├── index.html       # Customer-facing digital menu & order drawer
├── style.css        # Editorial typography, responsive layout & drawer styles
├── app.js           # Google Sheets CSV parser, cart state & WhatsApp formatter
├── qr.html          # Staff tool for generating & printing table QR cards
└── assets/          # Preview screenshots for documentation
