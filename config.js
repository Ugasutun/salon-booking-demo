// Per-client config: change these values to reuse the template for a real salon.
window.SALON_CONFIG = {
  name: "Glow & Co. Salon",
  tagline: "Kaduna · Open Mon–Sat, 9am–8pm",
  rating: 4.9, reviewCount: 128,
  // Demo placeholder — replace with salon's real WhatsApp number (country code, no +).
  whatsappNumber: "2348000000000",
  depositPercent: 30, // Nigerian salons commonly take 30–50% to secure a slot
  cancellationPolicy: "Free reschedule up to 24 hours before. Deposit secures your slot and is deducted from your total.",
  hours: { open: 9, close: 20, slotStepMins: 90, closedDay: 0 }, // closed Sunday
  services: [
    { name: "Knotless braids", category: "Braids", price: 25000, duration: "3–4 hrs", blurb: "Medium or large, hair not included.", popular: true },
    { name: "Wig install & styling", category: "Wigs", price: 15000, duration: "1 hr", blurb: "Frontal/closure install, melted and styled.", popular: true },
    { name: "Silk press", category: "Hair", price: 12000, duration: "1.5 hrs", blurb: "Wash, blowout and silk finish." },
    { name: "Haircut & beard trim", category: "Barbing", price: 5000, duration: "45 mins", blurb: "Clean cut, lineup and beard shaping." },
    { name: "Gel manicure", category: "Nails", price: 8000, duration: "1 hr", blurb: "Shape, cuticle care and gel polish." },
    { name: "Makeup (soft glam)", category: "Makeup", price: 20000, duration: "1 hr", blurb: "Soft glam for events and photos." }
  ],
  addons: [
    { name: "Extra length", price: 5000 },
    { name: "Boho curls", price: 7000 },
    { name: "Wash & treatment", price: 4000 },
    { name: "Home service (Kaduna)", price: 10000 }
  ],
  staff: [
    { name: "Any stylist", role: "First available", rating: 4.9 },
    { name: "Amina", role: "Braids specialist", rating: 5.0 },
    { name: "Grace", role: "Wig installs & makeup", rating: 4.9 },
    { name: "Tunde", role: "Barber", rating: 4.8 }
  ],
  gallery: [ // gradient tiles in demo; swap `img` URLs for real client photos
    { label: "Knotless braids", hue: 330 }, { label: "Wig install", hue: 280 },
    { label: "Silk press", hue: 20 }, { label: "Clean fade", hue: 210 },
    { label: "Gel nails", hue: 350 }, { label: "Soft glam", hue: 45 }
  ],
  reviews: [
    { name: "Fatima A.", stars: 5, text: "Booked on WhatsApp in the morning, braids done same day. No waiting around.", service: "Knotless braids" },
    { name: "Chiamaka O.", stars: 5, text: "Wig install was clean and she explained aftercare. Will rebook.", service: "Wig install" },
    { name: "Ibrahim S.", stars: 5, text: "Picked my barber and time online, in and out in 40 minutes.", service: "Haircut" }
  ]
};
