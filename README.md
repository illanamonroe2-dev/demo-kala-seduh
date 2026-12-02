# Kala Seduh — Zero-Backend Digital Cafe Menu & WhatsApp Ordering

A lightweight, editorial-style digital menu and ordering web app built for cafes and F&B businesses. Designed to eliminate monthly SaaS subscription fees by using **Google Sheets as a live CMS** and **WhatsApp** as the order fulfillment channel.

## Live Demo

* **Standard View (Manual Table / Takeaway):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/](https://illanamonroe2-dev.github.io/demo-kala-seduh/)
* **QR Code Simulation (Auto-detect Table 04):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04](https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04)

## Key Features

* **Google Sheets CMS:** Manage 30+ menu items, categories, prices, descriptions, and stock availability (`tersedia` / `habis`) directly from a spreadsheet—no coding or admin panel required.
* **Automatic Category Grouping & Filtering:** Dynamically generates category tabs and groups items under ordered sections (*Signature*, *Kopi*, *Non-Kopi*, *Mocktail*, *Cemilan*, *Makanan Berat*).
* **Automatic QR Table Detection:** Reads `?meja=XX` URL parameters via `URLSearchParams` to pre-fill table numbers when customers scan a table QR code.
* **Smart Stock Locking:** Items marked `habis` are automatically dimmed, labeled *Habis hari ini*, and blocked from being ordered.
* **Editorial UI & Slide-Over Order Drawer:** Single-column print-inspired layout (*Newsreader* + *Plus Jakarta Sans*) with progressive quantity controls (`+` expands to `− qty +`), a floating order bar, and a slide-over order drawer (adapts to a bottom sheet on mobile).
* **WhatsApp Ordering with Bar Notes:** Compiles selected items, quantities, subtotals, table number, customer name, and optional bar notes (e.g., *less sugar*, *ice on the side*) into a formatted WhatsApp message with a collapsible text preview.

## Tech Stack

* **Frontend:** Vanilla HTML5, CSS3 (Custom Properties, Flexbox, Grid), ES6 JavaScript
* **Data Source:** Google Sheets (Published as CSV via `fetch()` + custom CSV parser with local fallback)
* **Hosting:** GitHub Pages (Static, $0/month hosting cost)

## Google Sheets Structure

Publish the sheet to the web as **CSV** (`output=csv`) with the following headers in Row 1:

| `id` | `nama` | `kategori` | `harga` | `status` | `deskripsi` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Es Kopi Susu Gula Aren | Kopi | 18000 | tersedia | Espresso house blend dengan susu segar dan gula aren |
| 11 | Butterscotch Sea Salt Latte | Signature | 26000 | tersedia | Espresso house blend dengan saus butterscotch dan foam sea salt gurih |
| 15 | Pistachio Cream Latte | Signature | 30000 | habis | Kopi susu dingin dengan krim pistachio lembut dan remahan kacang |

## Local Setup

1. Clone or download this repository.
2. Open `app.js` and replace `CSV_URL` with your published Google Sheets CSV link (`output=csv`).
3. Replace `WHATSAPP_NUMBER` with your target WhatsApp number (format: `628xxxxxxxxxx`, without `+` or spaces).
4. Open `index.html` using Live Server or deploy directly to GitHub Pages.# Kala Seduh — Zero-Backend Digital Cafe Menu & WhatsApp Ordering

A lightweight, editorial-style digital menu and ordering web app built for cafes and F&B businesses. Designed to eliminate monthly SaaS subscription fees by using **Google Sheets as a live CMS** and **WhatsApp** as the order fulfillment channel.

## Live Demo

* **Standard View (Manual Table / Takeaway):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/](https://illanamonroe2-dev.github.io/demo-kala-seduh/)
* **QR Code Simulation (Auto-detect Table 04):** [https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04](https://illanamonroe2-dev.github.io/demo-kala-seduh/?meja=04)

## Key Features

* **Google Sheets CMS:** Manage 30+ menu items, categories, prices, descriptions, and stock availability (`tersedia` / `habis`) directly from a spreadsheet—no coding or admin panel required.
* **Automatic Category Grouping & Filtering:** Dynamically generates category tabs and groups items under ordered sections (*Signature*, *Kopi*, *Non-Kopi*, *Mocktail*, *Cemilan*, *Makanan Berat*).
* **Automatic QR Table Detection:** Reads `?meja=XX` URL parameters via `URLSearchParams` to pre-fill table numbers when customers scan a table QR code.
* **Smart Stock Locking:** Items marked `habis` are automatically dimmed, labeled *Habis hari ini*, and blocked from being ordered.
* **Editorial UI & Slide-Over Order Drawer:** Single-column print-inspired layout (*Newsreader* + *Plus Jakarta Sans*) with progressive quantity controls (`+` expands to `− qty +`), a floating order bar, and a slide-over order drawer (adapts to a bottom sheet on mobile).
* **WhatsApp Ordering with Bar Notes:** Compiles selected items, quantities, subtotals, table number, customer name, and optional bar notes (e.g., *less sugar*, *ice on the side*) into a formatted WhatsApp message with a collapsible text preview.

## Tech Stack

* **Frontend:** Vanilla HTML5, CSS3 (Custom Properties, Flexbox, Grid), ES6 JavaScript
* **Data Source:** Google Sheets (Published as CSV via `fetch()` + custom CSV parser with local fallback)
* **Hosting:** GitHub Pages (Static, $0/month hosting cost)

## Google Sheets Structure

Publish the sheet to the web as **CSV** (`output=csv`) with the following headers in Row 1:

| `id` | `nama` | `kategori` | `harga` | `status` | `deskripsi` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Es Kopi Susu Gula Aren | Kopi | 18000 | tersedia | Espresso house blend dengan susu segar dan gula aren |
| 11 | Butterscotch Sea Salt Latte | Signature | 26000 | tersedia | Espresso house blend dengan saus butterscotch dan foam sea salt gurih |
| 15 | Pistachio Cream Latte | Signature | 30000 | habis | Kopi susu dingin dengan krim pistachio lembut dan remahan kacang |

## Local Setup

1. Clone or download this repository.
2. Open `app.js` and replace `CSV_URL` with your published Google Sheets CSV link (`output=csv`).
3. Replace `WHATSAPP_NUMBER` with your target WhatsApp number (format: `628xxxxxxxxxx`, without `+` or spaces).
4. Open `index.html` using Live Server or deploy directly to GitHub Pages.
