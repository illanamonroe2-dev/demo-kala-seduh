# Kala Seduh — Zero-Backend Digital Cafe Menu & WhatsApp Ordering

A lightweight, editorial-style digital menu and ordering web app built for cafes and F&B businesses. Designed to eliminate monthly SaaS subscription fees by using **Google Sheets as a real-time CMS** and **WhatsApp** as the order fulfillment channel.

## Live Demo

* **Standard View (Manual Table / Takeaway):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/](https://illanamonroe2-dev.github.io/demo-kala-seduh/)
* **QR Code Simulation (Auto-detect Table 04):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04](https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04)

## Key Features

* **Google Sheets CMS:** Cafe owners can update prices, descriptions, or toggle item availability (`tersedia` / `habis`) directly from a spreadsheet—no coding or admin panel required.
* **Automatic QR Table Detection:** Reads `?meja=XX` URL parameters via `URLSearchParams` to pre-fill table numbers when customers scan a table QR code.
* **Smart Stock Locking:** Out-of-stock items are automatically dimmed and disabled from being added to the cart.
* **WhatsApp Order Formatting:** Compiles selected items, quantities, subtotals, table number, and customer name into a clean, pre-filled WhatsApp message.
* **Editorial & Responsive UI:** Built with a print-inspired cafe menu aesthetic (*Newsreader* + *Plus Jakarta Sans*) that adapts cleanly from a 2-column desktop layout to a mobile-first ordering experience.

## Tech Stack

* **Frontend:** Vanilla HTML5, CSS3 (Custom Properties, Grid, Flexbox), ES6 JavaScript
* **Data Source:** Google Sheets (Published as CSV via `fetch()` + custom CSV parser)
* **Hosting:** GitHub Pages (Static, $0/month hosting cost)

## Google Sheets Structure

The app reads a published CSV with the following column headers in Row 1:

| `id` | `nama` | `kategori` | `harga` | `status` | `deskripsi` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Es Kopi Susu Gula Aren | Kopi | 18000 | tersedia | Espresso susu segar dan gula aren |
| 2 | Americano | Kopi | 15000 | habis | Double shot espresso dan air mineral |

## Local Setup

1. Clone or download this repository.
2. Open `app.js` and replace `CSV_URL` with your published Google Sheets CSV link (`output=csv`).
3. Replace `WHATSAPP_NUMBER` with your target WhatsApp number (format: `628xxxxxxxxxx`).
4. Open `index.html` using Live Server or deploy directly to GitHub Pages.
