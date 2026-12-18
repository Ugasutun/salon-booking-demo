# Salon Booking Demo — "Never Miss a Booking"

A demo booking website for a fictional salon (**Glow & Co. Salon**, Kaduna), built as a
productized automation template for salons, barbershops and beauty studios.

The idea: salons lose bookings when the owner is busy with a client and can't reply on
WhatsApp. This template gives them a booking page plus instant answers, so customers
book themselves.

## Features

- **Services & prices** rendered from one config file (`config.js`) — swap name, prices
  and services per client in minutes.
- **WhatsApp booking form** — customer picks service, date and time; one tap opens
  WhatsApp (`wa.me`) with the booking pre-filled for the salon to confirm.
- **FAQ auto-reply chat widget** — instant demo answers for prices, opening hours,
  location and how to book (the same answers the WhatsApp assistant would send).
- Fully static, mobile-first, no backend or build step. Host anywhere (Vercel, Netlify,
  GitHub Pages).

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Customize for a real client

Edit `config.js`:

```js
window.SALON_CONFIG = {
  name: "Your Salon Name",
  whatsappNumber: "2348XXXXXXXXX", // country code, no +
  services: [ { name: "...", price: 5000, duration: "45 mins", blurb: "..." } ]
};
```

> The WhatsApp number in this demo is a placeholder. No real client data is included.

## Package this supports

- Setup: booking page + WhatsApp auto-replies + Google/Instagram link setup
- Monthly: hosting, price/menu updates, support
- Built once as a template, copied per client

## Built by

[Ugasutun](https://github.com/Ugasutun) — fullstack developer, Kaduna, Nigeria.
Stack: HTML, CSS, vanilla JavaScript (template designed to port to Next.js/Node).

## v2 improvements (researched Fresha / Booksy / Square + Nigerian salons)

- Category filter chips + "Popular" badges + "from" pricing (size/length varies)
- Stylist selection with ratings (Booksy-style), gallery of recent work, client reviews + hero rating
- Add-ons with live estimated total and **deposit calculator** (30% default; Nigerian salons commonly take 30–50% by transfer, deducted from total) + cancellation/reschedule policy
- Generated time slots from opening hours, past dates blocked, closed Sundays handled
- Sticky mobile "Book now", deposit FAQ in chat widget
- Still fully static + config-driven: staff/gallery/reviews/addons/deposit all in `config.js`
