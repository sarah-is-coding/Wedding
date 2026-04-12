// ============================================================
//  WEDDING SITE — main script
//  Reads from CONFIG (config.js) and builds the page.
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  buildPage();
  initNav();
  initCountdown();
});

// ============================================================
//  PAGE BUILDER
// ============================================================
function buildPage() {
  setMeta();
  buildHero();
  buildVenue();
  buildSchedule();
  buildRsvp();
  buildDressCode();
  buildHotel();
  buildRegistry();
  buildFaq();
  buildPhotos();
  buildFooter();
}

// --- <title> and meta ---
function setMeta() {
  document.title = `${CONFIG.partner1} & ${CONFIG.partner2} — ${CONFIG.weddingDate}`;
}

// --- Hero ---
function buildHero() {
  const initials = getInitials(CONFIG.partner1) + ' & ' + getInitials(CONFIG.partner2);

  document.getElementById('hero-monogram').textContent = initials;
  document.getElementById('hero-name1').textContent = CONFIG.partner1;
  document.getElementById('hero-name2').textContent = CONFIG.partner2;
  document.getElementById('hero-date').textContent = CONFIG.weddingDate;
  document.getElementById('hero-venue-name').textContent = CONFIG.venue.name;
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('');
}

// --- Countdown ---
function initCountdown() {
  function update() {
    const now = new Date();
    const target = new Date(CONFIG.weddingDateISO + 'T00:00:00');
    const diff = target - now;

    if (diff <= 0) {
      document.getElementById('countdown').innerHTML = '<span style="font-family:var(--serif);font-size:2rem;color:var(--gold);">Today is the day! ♥</span>';
      return;
    }

    const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs  = Math.floor((diff % (1000 * 60)) / 1000);

    setCountUnit('cd-days',  days,  'Days');
    setCountUnit('cd-hours', hours, 'Hours');
    setCountUnit('cd-mins',  mins,  'Minutes');
    setCountUnit('cd-secs',  secs,  'Seconds');
  }

  update();
  setInterval(update, 1000);
}

function setCountUnit(id, val, label) {
  const el = document.getElementById(id);
  if (!el) return;
  el.querySelector('.countdown-num').textContent   = String(val).padStart(2, '0');
  el.querySelector('.countdown-label').textContent = label;
}

// --- Schedule ---
function buildSchedule() {
  setScheduleCard('ceremony-time',    CONFIG.ceremony.time,    CONFIG.ceremony.details);
  setScheduleCard('reception-time',   CONFIG.reception.time,   CONFIG.reception.details);
}

function setScheduleCard(id, time, details) {
  const card = document.getElementById(id);
  if (!card) return;
  card.querySelector('.time').textContent = time;
  if (details) card.querySelector('p').textContent = details;
}

// --- Venue ---
function buildVenue() {
  const v = CONFIG.venue;
  document.getElementById('venue-name').textContent    = v.name;
  document.getElementById('venue-address').textContent = v.address + ', ' + v.cityStateZip;
  document.getElementById('venue-desc').textContent    = v.description;
  document.getElementById('venue-map-link').href       = v.mapsUrl;
}

// --- Hotel ---
function buildHotel() {
  const h = CONFIG.hotel;
  document.getElementById('hotel-name').textContent  = h.name;
  document.getElementById('hotel-link').href         = h.bookingUrl;
  document.getElementById('hotel-note').textContent  = h.note;
}

// --- Dress Code ---
function buildDressCode() {
  document.getElementById('dresscode-label').textContent   = CONFIG.dressCode.label;
  document.getElementById('dresscode-details').textContent = CONFIG.dressCode.details;
}

// --- Registry ---
function buildRegistry() {
  const container = document.getElementById('registry-links');
  const noteEl    = document.getElementById('registry-note');

  if (CONFIG.registry.length === 0) {
    noteEl.textContent = CONFIG.registryNote;
    container.style.display = 'none';
    return;
  }

  noteEl.style.display = 'none';
  CONFIG.registry.forEach(r => {
    const a = document.createElement('a');
    a.href = r.url;
    a.className = 'btn btn-outline';
    a.textContent = r.store;
    a.target = '_blank';
    a.rel = 'noopener';
    container.appendChild(a);
  });
}

// --- RSVP ---
function buildRsvp() {
  document.getElementById('rsvp-deadline').textContent = `Kindly reply by ${CONFIG.rsvp.deadline}`;
  document.getElementById('rsvp-link').href            = CONFIG.rsvp.formUrl;
}

// --- FAQ ---
function buildFaq() {
  const list = document.getElementById('faq-list');
  CONFIG.faq.forEach(item => {
    const details = document.createElement('details');
    details.innerHTML = `<summary>${item.q}</summary><p>${item.a}</p>`;
    list.appendChild(details);
  });
}

// --- Photos ---
function buildPhotos() {
  const grid        = document.getElementById('photo-grid');
  const placeholder = document.getElementById('photos-placeholder');

  if (CONFIG.photos.length === 0) {
    placeholder.textContent = CONFIG.photosNote;
    grid.style.display = 'none';
    return;
  }

  placeholder.style.display = 'none';
  CONFIG.photos.forEach(p => {
    const img = document.createElement('img');
    img.src = p.src;
    img.alt = p.alt;
    grid.appendChild(img);
  });
}

// --- Footer ---
function buildFooter() {
  document.getElementById('footer-names').textContent = `${CONFIG.partner1} & ${CONFIG.partner2}`;
  document.getElementById('footer-date').textContent  = CONFIG.weddingDate;
}

// ============================================================
//  NAV — sticky + transparent-to-solid on scroll
// ============================================================
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}
