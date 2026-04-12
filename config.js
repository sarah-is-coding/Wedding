// ============================================================
//  WEDDING SITE CONFIGURATION
//  Edit this file to update all site content.
// ============================================================

const CONFIG = {

  // --- Couple ---
  partner1: "Greg Thatcher",
  partner2: "Sarah Murdock",

  // --- Date & Time ---
  weddingDate: "October 10, 2026",          // display string
  weddingDateISO: "2026-10-10",             // used for countdown timer
  ceremony: {
    time: "TBD",
    details: ""
  },
  reception: {
    time: "TBD",
    details: ""
  },

  // --- Venue ---
  venue: {
    name: "Mohican Lodge and Conference Center",
    address: "1098 Ashland County Road 3006",
    cityStateZip: "Perrysville, OH 44864",
    mapsUrl: "https://maps.google.com/?q=Mohican+Lodge+and+Conference+Center+Perrysville+OH",
    description: "Nestled in the heart of Ohio's beautiful Mohican State Park, surrounded by autumn foliage."
  },

  // --- Hotel / Accommodations ---
  hotel: {
    name: "Mohican Lodge and Conference Center",
    bookingUrl: "https://www.mohicanlodge.com/lodging",
    note: "A room block has been reserved. Use the link above to book at the group rate."
  },

  // --- Dress Code ---
  dressCode: {
    label: "No strict dress code!",
    details: "Wear whatever makes you feel great. Our only ask: please avoid vibrant colors and terracotta."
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
    note: "Kindly reply by August 1, 2026."
  },

  // --- FAQ ---
  faq: [
    {
      q: "Is there parking at the venue?",
      a: "Yes, free parking is available on site at Mohican Lodge."
    },
    {
      q: "Are children welcome?",
      a: "We love your little ones! Please indicate the number of children when you RSVP."
    },
    {
      q: "What should I do if I have dietary restrictions?",
      a: "Please note any dietary restrictions in your RSVP and we will do our best to accommodate."
    },
    {
      q: "Can I take photos during the ceremony?",
      a: "We will have an unplugged ceremony — please keep phones and cameras away so you can be present with us. A photographer will capture every moment!"
    },
    {
      q: "Will there be transportation to/from the venue?",
      a: "Details TBD — check back closer to the date."
    }
  ],

  // --- Photos ---
  // Add { src: "photos/your-photo.jpg", alt: "description" } entries
  photos: [
    // { src: "photos/photo1.jpg", alt: "Greg and Sarah" },
  ],
  photosNote: "Photos coming soon!",

};
