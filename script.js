const cfg = window.SALON_CONFIG;
const naira = n => "₦" + n.toLocaleString("en-NG");

// Render services + booking select from config
const grid = document.getElementById("serviceGrid");
const select = document.getElementById("serviceSelect");
cfg.services.forEach(s => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `<h3>${s.name}</h3><div class="price">${naira(s.price)}</div>
    <p>${s.blurb}</p><p>⏱ ${s.duration}</p>`;
  const btn = document.createElement("button");
  btn.textContent = "Book this";
  btn.onclick = () => {
    select.value = s.name;
    document.getElementById("book").scrollIntoView({ behavior: "smooth" });
  };
  card.appendChild(btn);
  grid.appendChild(card);

  const opt = document.createElement("option");
  opt.value = s.name;
  opt.textContent = `${s.name} — ${naira(s.price)}`;
  select.appendChild(opt);
});

// Booking form -> WhatsApp deep link with prefilled message
document.getElementById("bookingForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const svc = cfg.services.find(s => s.name === f.get("service"));
  const lines = [
    `Hello ${cfg.name}! I'd like to book an appointment.`,
    ``,
    `Name: ${f.get("name")}`,
    `Service: ${f.get("service")} (${svc ? naira(svc.price) : ""})`,
    `Date: ${f.get("date")}`,
    `Time: ${f.get("time")}`
  ];
  if (f.get("notes")) lines.push(`Notes: ${f.get("notes")}`);
  lines.push(``, `Please confirm if this slot is available. Thank you!`);
  const url = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank");
});

// FAQ auto-reply chat widget (demo of the WhatsApp assistant answers)
const panel = document.getElementById("chatPanel");
const body = document.getElementById("chatBody");
let greeted = false;
document.getElementById("chatToggle").onclick = () => {
  panel.hidden = !panel.hidden;
  if (!panel.hidden && !greeted) {
    greeted = true;
    addMsg("bot", `Hi! Welcome to ${cfg.name} 💅 Ask me about prices, opening hours, location, or how to book.`);
  }
};
function addMsg(who, text) {
  const d = document.createElement("div");
  d.className = "msg " + who;
  d.textContent = text;
  body.appendChild(d);
  body.scrollTop = body.scrollHeight;
}
function answer(q) {
  q = q.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("how much"))
    return "Our prices: " + cfg.services.map(s => `${s.name} ${naira(s.price)}`).join(" · ") + ". Tap Book to reserve a slot.";
  if (q.includes("hour") || q.includes("open") || q.includes("close") || q.includes("time"))
    return "We're open Monday to Saturday, 9am–8pm. Closed on Sundays.";
  if (q.includes("where") || q.includes("location") || q.includes("address"))
    return "We're in Kaduna (demo address). In the real setup, this reply includes the salon's exact address and a map link.";
  if (q.includes("book") || q.includes("appointment") || q.includes("reserve"))
    return "Easy: pick a service and time in the booking form on this page, then tap “Send booking on WhatsApp”. We'll confirm your slot there.";
  if (q.includes("hello") || q.includes("hi"))
    return `Hello! Welcome to ${cfg.name}. Ask me about prices, hours, location, or booking.`;
  return "I can help with prices, opening hours, location and booking. For anything else, message us on WhatsApp and a human will reply.";
}
document.querySelectorAll(".chat-quick button").forEach(b => {
  b.onclick = () => { addMsg("me", b.textContent); setTimeout(() => addMsg("bot", answer(b.dataset.q)), 350); };
});
document.getElementById("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("chatInput");
  if (!input.value.trim()) return;
  addMsg("me", input.value);
  const q = input.value;
  input.value = "";
  setTimeout(() => addMsg("bot", answer(q)), 350);
});
