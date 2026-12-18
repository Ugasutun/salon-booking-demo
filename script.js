const cfg = window.SALON_CONFIG;
const naira = n => "₦" + n.toLocaleString("en-NG");
const $ = id => document.getElementById(id);
const stars = n => "★".repeat(n) + "☆".repeat(5 - n);

$("tagline").textContent = cfg.tagline;
$("heroRating").textContent = `${stars(Math.round(cfg.rating))} ${cfg.rating} · ${cfg.reviewCount} reviews`;
$("policy").textContent = cfg.cancellationPolicy + " Opens WhatsApp pre-filled; salon confirms there.";

// Services + category filters (Fresha/Booksy style menu)
const grid = $("serviceGrid"), select = $("serviceSelect"), filters = $("filters");
const cats = ["All", ...new Set(cfg.services.map(s => s.category))];
function renderServices(cat = "All") {
  grid.innerHTML = "";
  cfg.services.filter(s => cat === "All" || s.category === cat).forEach(s => {
    const card = document.createElement("div"); card.className = "card";
    card.innerHTML = `${s.popular ? '<span class="badge">Popular</span>' : ""}<h3>${s.name}</h3>
      <div class="price">from ${naira(s.price)}</div><p>${s.blurb}</p><p>⏱ ${s.duration}</p>`;
    const btn = document.createElement("button"); btn.textContent = "Book this";
    btn.onclick = () => { select.value = s.name; updateSummary(); $("book").scrollIntoView({ behavior: "smooth" }); };
    card.appendChild(btn); grid.appendChild(card);
  });
}
cats.forEach((c, i) => {
  const b = document.createElement("button"); b.textContent = c; if (!i) b.className = "active";
  b.onclick = () => { filters.querySelectorAll("button").forEach(x => x.classList.remove("active")); b.classList.add("active"); renderServices(c); };
  filters.appendChild(b);
});
renderServices();
cfg.services.forEach(s => {
  const o = document.createElement("option"); o.value = s.name;
  o.textContent = `${s.name} — from ${naira(s.price)}`; select.appendChild(o);
});

// Staff (Booksy portfolio-style choice)
cfg.staff.forEach(p => {
  const o = document.createElement("option"); o.value = p.name;
  o.textContent = `${p.name} · ${p.role} · ★ ${p.rating}`; $("staffSelect").appendChild(o);
});

// Gallery + reviews (trust builders)
cfg.gallery.forEach(g => {
  const d = document.createElement("div"); d.className = "tile";
  d.style.background = g.img ? `url(${g.img}) center/cover` :
    `linear-gradient(135deg,hsl(${g.hue} 65% 45%),hsl(${g.hue + 40} 70% 65%))`;
  d.innerHTML = `<span>${g.label}</span>`; $("galleryGrid").appendChild(d);
});
cfg.reviews.forEach(r => {
  const d = document.createElement("div"); d.className = "card";
  d.innerHTML = `<div class="stars">${stars(r.stars)}</div><p>“${r.text}”</p><p><strong>${r.name}</strong> · ${r.service}</p>`;
  $("reviewGrid").appendChild(d);
});

// Add-ons + live total/deposit summary (Nigerian deposit norm)
cfg.addons.forEach(a => {
  const l = document.createElement("label"); l.className = "addon";
  l.innerHTML = `<input type="checkbox" name="addon" value="${a.name}" data-price="${a.price}"><span class="addon-name">${a.name}</span><span class="addon-price">+${naira(a.price)}</span>`;
  $("addonList").appendChild(l);
});
function totals() {
  const svc = cfg.services.find(s => s.name === select.value);
  const addons = [...document.querySelectorAll("input[name=addon]:checked")];
  const total = (svc ? svc.price : 0) + addons.reduce((t, a) => t + +a.dataset.price, 0);
  return { svc, addons, total, deposit: Math.round(total * cfg.depositPercent / 100) };
}
function buildMessage() {
  const { svc, addons, total, deposit } = totals();
  const name = $("nameInput").value.trim(), date = $("dateInput").value,
    time = $("timeSelect").value, notes = $("notesInput").value.trim();
  const lines = [`Hello ${cfg.name}! I'd like to book an appointment.`, ``,
    `Name: ${name || "[your name]"}`,
    `Service: ${select.value} (from ${svc ? naira(svc.price) : ""})`,
    `Stylist: ${$("staffSelect").value}`];
  if (addons.length) lines.push(`Add-ons: ${addons.map(a => a.value).join(", ")}`);
  lines.push(`Date: ${date || "[pick a date]"}`, `Time: ${time || "[pick a time]"}`,
    `Estimated total: ${naira(total)} · Deposit (${cfg.depositPercent}%): ${naira(deposit)}`);
  if (notes) lines.push(`Notes: ${notes}`);
  lines.push(``, `Please confirm if this slot is available and send deposit details. Thank you!`);
  return lines.join("\n");
}
function updateSummary() {
  const { total, deposit } = totals();
  $("summary").innerHTML = `Estimated total <strong>${naira(total)}</strong> · Deposit to secure slot (${cfg.depositPercent}%) <strong>${naira(deposit)}</strong><br><span>Balance ${naira(total - deposit)} paid at the salon. Final price confirmed on WhatsApp.</span>`;
  $("waPreview").textContent = buildMessage();
}
const bookingForm = document.getElementById("bookingForm");
bookingForm.addEventListener("change", updateSummary);
bookingForm.addEventListener("input", updateSummary);

// Date (no past, closed Sundays) + generated time slots
const dateInput = $("dateInput");
dateInput.min = new Date().toISOString().slice(0, 10);
function slots() {
  const sel = $("timeSelect"); sel.innerHTML = "";
  const d = dateInput.value ? new Date(dateInput.value + "T12:00") : null;
  if (d && d.getDay() === cfg.hours.closedDay) {
    sel.innerHTML = "<option value=''>Closed Sundays — pick another day</option>"; return;
  }
  for (let m = cfg.hours.open * 60; m < cfg.hours.close * 60; m += cfg.hours.slotStepMins) {
    const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, "0");
    const label = `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? "AM" : "PM"}`;
    const o = document.createElement("option"); o.textContent = label; sel.appendChild(o);
  }
}
dateInput.addEventListener("change", () => { slots(); updateSummary(); }); slots(); updateSummary();

// Booking -> WhatsApp
bookingForm.addEventListener("submit", e => {
  e.preventDefault();
  if (!$("timeSelect").value) { alert("Please pick another day — closed Sundays."); return; }
  window.open(`https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(buildMessage())}`, "_blank");
});

// FAQ auto-reply chat widget
const panel = $("chatPanel"), body = $("chatBody"); let greeted = false;
$("chatToggle").onclick = () => {
  panel.hidden = !panel.hidden;
  if (!panel.hidden && !greeted) { greeted = true;
    addMsg("bot", `Hi! Welcome to ${cfg.name} 💅 Ask me about prices, deposit, hours, location, or booking.`); }
};
function addMsg(who, text) {
  const d = document.createElement("div"); d.className = "msg " + who; d.textContent = text;
  body.appendChild(d); body.scrollTop = body.scrollHeight;
}
function answer(q) {
  q = q.toLowerCase();
  if (q.includes("deposit") || q.includes("pay") || q.includes("transfer"))
    return `A ${cfg.depositPercent}% deposit secures your slot, deducted from your total. ${cfg.cancellationPolicy} We send bank details on WhatsApp after confirming.`;
  if (q.includes("price") || q.includes("cost") || q.includes("how much"))
    return "Our prices: " + cfg.services.map(s => `${s.name} from ${naira(s.price)}`).join(" · ") + ". Tap Book to reserve.";
  if (q.includes("hour") || q.includes("open") || q.includes("close"))
    return "We're open Monday to Saturday, 9am–8pm. Closed on Sundays.";
  if (q.includes("where") || q.includes("location") || q.includes("address"))
    return "We're in Kaduna (demo address). Real setup includes exact address + map link.";
  if (q.includes("book") || q.includes("appointment") || q.includes("reserve"))
    return "Pick service, stylist and time in the booking form, then tap “Send booking on WhatsApp”. We'll confirm there.";
  if (q.includes("hello") || q.includes("hi"))
    return `Hello! Welcome to ${cfg.name}. Ask me about prices, deposit, hours, location, or booking.`;
  return "I can help with prices, deposit, hours, location and booking. For anything else, message us on WhatsApp.";
}
document.querySelectorAll(".chat-quick button").forEach(b => {
  b.onclick = () => { addMsg("me", b.textContent); setTimeout(() => addMsg("bot", answer(b.dataset.q)), 350); };
});
$("chatForm").addEventListener("submit", e => {
  e.preventDefault(); const input = $("chatInput");
  if (!input.value.trim()) return;
  addMsg("me", input.value); const q = input.value; input.value = "";
  setTimeout(() => addMsg("bot", answer(q)), 350);
});
