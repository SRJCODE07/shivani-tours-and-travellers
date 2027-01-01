const WHATSAPP_NUMBER = "918552964364";

function openWhatsApp(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Quick Booking Form (Date Guard + Validation + WhatsApp)
const travelDateInput = document.getElementById("travel-date");
if (travelDateInput) {
  const today = new Date().toISOString().split("T")[0];
  travelDateInput.min = today;
  travelDateInput.value = today;
}

const bookingForm = document.getElementById("quick-booking-form");
const formMsg = document.getElementById("form-msg");

if (bookingForm && formMsg) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const tripType = document.getElementById("trip-type").value;
    const pickup = document.getElementById("pickup").value.trim();
    const drop = document.getElementById("drop").value.trim();
    const travelDate = document.getElementById("travel-date").value;

    if (!pickup || !drop || !travelDate) {
      formMsg.textContent = "Please enter pickup location, destination, and travel date.";
      formMsg.className = "form-msg error";
      return;
    }

    formMsg.textContent = "Opening WhatsApp with your trip details...";
    formMsg.className = "form-msg success";

    const msg =
      `Hello Shivani Tours and Travellers,\n` +
      `I want a cab quote:\n` +
      `• Trip Type: ${tripType}\n` +
      `• Pickup: ${pickup}\n` +
      `• Drop: ${drop}\n` +
      `• Travel Date: ${travelDate}`;

    openWhatsApp(msg);
  });
}

// 3. Route Category Filter Tabs
const filterButtons = document.querySelectorAll(".filter-btn");
const routeCards = document.querySelectorAll(".route-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const selected = btn.dataset.filter;
    routeCards.forEach((card) => {
      const match = selected === "all" || card.dataset.category === selected;
      card.classList.toggle("hidden", !match);
    });
  });
});

// 4. Route & Fleet Direct WhatsApp Booking Buttons
document.querySelectorAll(".route-book-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const routeName = btn.dataset.route || "Cab Booking";
    const msg = `Hello Shivani Tours and Travellers, please share availability and fare for: ${routeName}.`;
    openWhatsApp(msg);
  });
});

// 5. Interactive Fare Estimator
const estTrip = document.getElementById("est-trip");
const estKm = document.getElementById("est-km");
const estResult = document.getElementById("est-result");
const estNote = document.getElementById("est-note");
const estWhatsappBtn = document.getElementById("est-whatsapp-btn");

let latestEstimateSummary = "";

const DEFAULT_KM = {
  roundtrip: 300,
  oneway: 150,
  local: 80,
};

function updateFareEstimate() {
  if (!estTrip || !estKm || !estResult || !estNote) return;

  const type = estTrip.value;
  const rawKm = Math.max(10, Number(estKm.value) || 0);
  let fare = 0;
  let note = "";

  if (type === "roundtrip") {
    const billedKm = Math.max(300, rawKm);
    fare = billedKm * 14;
    note = `Estimated for ${billedKm} km (min 300 km/day @ ₹14/km). Toll, parking & night charges extra.`;
    latestEstimateSummary = `Outstation Round Trip (~${rawKm} km), approx. ₹${fare.toLocaleString("en-IN")}`;
  } else if (type === "oneway") {
    const billedKm = Math.max(150, rawKm);
    fare = billedKm * 15;
    note = `Estimated for ${billedKm} km (min 150 km @ ₹15/km). Toll & parking extra as actuals.`;
    latestEstimateSummary = `Intercity One-Way Drop (~${rawKm} km), approx. ₹${fare.toLocaleString("en-IN")}`;
  } else {
    const extraKm = Math.max(0, rawKm - 80);
    fare = 2100 + extraKm * 14;
    note = `Base ₹2,100 (8 Hr / 80 Km)${extraKm > 0 ? ` + ${extraKm} extra km @ ₹14/km` : ""}. Parking extra.`;
    latestEstimateSummary = `Pune Local Package (~${rawKm} km), approx. ₹${fare.toLocaleString("en-IN")}`;
  }

  estResult.textContent = `₹${fare.toLocaleString("en-IN")}`;
  estNote.textContent = note;
}

if (estTrip && estKm) {
  estTrip.addEventListener("change", () => {
    estKm.value = DEFAULT_KM[estTrip.value] || 150;
    updateFareEstimate();
  });

  estKm.addEventListener("input", updateFareEstimate);
  updateFareEstimate();
}

if (estWhatsappBtn) {
  estWhatsappBtn.addEventListener("click", () => {
    const msg = `Hello Shivani Tours and Travellers, I checked the website fare estimator (${latestEstimateSummary}). Please share the exact final quote.`;
    openWhatsApp(msg);
  });
}

// 6. FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  if (!questionBtn) return;

  questionBtn.addEventListener("click", () => {
    const isAlreadyOpen = item.classList.contains("open");

    faqItems.forEach((other) => {
      other.classList.remove("open");
      const otherBtn = other.querySelector(".faq-question");
      if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
    });

    if (!isAlreadyOpen) {
      item.classList.add("open");
      questionBtn.setAttribute("aria-expanded", "true");
    }
  });
});

// 7. Dynamic Footer Year
const yearEl = document.getElementById("current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 8. Gallery Lightbox Modal
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function closeLightbox() {
  if (lightbox) lightbox.classList.remove("open");
}

if (lightbox && lightboxImg && lightboxCaption) {
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (!img) return;

      const caption = item.querySelector("figcaption");
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = caption ? caption.textContent : "";
      lightbox.classList.add("open");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}
// END OF SCRIPT.JS
