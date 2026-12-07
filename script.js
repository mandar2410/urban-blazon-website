// EDIT THESE THREE LINES with the owner's real details (country code, no + or spaces), e.g. whatsapp: "919876543210"
const CONFIG = { whatsapp: "916378238657", phone: "+916378238657", phoneDisplay: "+91 63782 38657" };

const phoneLine = document.getElementById("phoneLine");
if (CONFIG.phone) {
  const link = document.getElementById("phoneLink");
  link.href = "tel:" + CONFIG.phone;
  link.textContent = CONFIG.phoneDisplay || CONFIG.phone;
  phoneLine.hidden = false;
}

document.getElementById("enquiry").addEventListener("submit", function (e) {
  e.preventDefault();
  const note = document.getElementById("formNote");
  const f = new FormData(e.target);
  const text = "Hello Urban Blazon, I would like to enquire about shirts.\n" +
    "Name: " + f.get("name") + "\nBusiness: " + (f.get("business") || "-") +
    "\nShirt type: " + f.get("type") + "\nQuantity: " + (f.get("qty") || "-") +
    "\nDetails: " + (f.get("details") || "-");
  if (!CONFIG.whatsapp) {
    note.textContent = "WhatsApp number is not set yet. Add it in script.js.";
    return;
  }
  note.textContent = "Opening WhatsApp. Review the message and press send.";
  window.open("https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
});

// Reveal-on-scroll: adds the "in" class once an element enters view (CSS does the animation)
const items = document.querySelectorAll(".reveal, .steps li");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add("in"));
}
