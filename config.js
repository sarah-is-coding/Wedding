// ============================================================
//  WEDDING SITE CONFIGURATION
//  Edit this file to update all site content.
// ============================================================

const CONFIG = {

  // --- Couple ---
  partner1: "Sarah Murdock",
  partner2: "Greg Thatcher",

  // --- Date & Time ---
  weddingDate: "October 10, 2026",          // display string
  weddingDateISO: "2026-10-10",             // used for countdown timer
  ceremony: {
    time: "2:30 PM",
    details: "Please be seated by 2:15 PM."
  },
  reception: {
    time: "3:00 PM",
    details: "Cocktail hour and entertainment until dinner at 4:30 PM, followed by dancing and mingling."
  },

  // --- Venue ---
  venue: {
    name: "Mohican Lodge and Conference Center",
    address: "1098 Ashland County Road 3006",
    cityStateZip: "Perrysville, OH 44864",
    mapsUrl: "https://maps.google.com/?q=Mohican+Lodge+and+Conference+Center+Perrysville+OH",
  },

  // --- Hotel / Accommodations ---
  hotel: {
    name: "Mohican Lodge and Conference Center",
    bookingUrl: "https://www.mohicanlodge.com/lodging",
  },

  // --- Dress Code ---
  dressCode: {
    label: "Semi-Casual",
    details: "Please avoid vibrant colors and terracotta."
  },

  // --- Registry & Giving ---
  registry: [
    { store: "Registry (Listful)", url: "https://www.listful.com/sgmdoc7/list/wedding-125e6957" },
    { store: "Send a Gift via Venmo", url: "https://venmo.com/u/sgracem0" },
  ],
  registryNote: "",

  // --- RSVP ---
  rsvp: {
    deadline: "August 1, 2026",
    formUrl: "https://quikrsvp.com/sarah-greg-wedding-qog7",
    note: "Kindly reply by August 10, 2026."
  },

  // --- FAQ ---
  faq: [
    {
      q: "Is there parking at the venue?",
      a: "Yes, free parking is available on site at Mohican Lodge."
    },
  ],

  // --- Photos ---
  // Add { src: "photos/your-photo.jpg", alt: "description" } entries
  photos: [
    // { src: "photos/photo1.jpg", alt: "Greg and Sarah" },
  ],
  photosNote: "Photos coming soon!",

};
