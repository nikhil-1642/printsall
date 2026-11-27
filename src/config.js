// ✏️ EDIT THIS FILE with your real business details.
// Phone numbers: country code + number, digits only (India = 91).
export const BUSINESS = {
  name: "Printsall",
  tagline: "Print it. Wear it. Hang it.",
  whatsapp: "919999999999", // <-- your WhatsApp number
  phone: "+919999999999", // <-- your calling number
  phoneDisplay: "+91 99999 99999", // <-- shown on the page
  email: "printsall.1.1@gmail.com",
  instagram: "https://instagram.com/akshayfire444",
  instagramHandle: "@akshayfire444",
  facebook: "https://facebook.com/Maprintvibes.printsall",
  address: "RH7J+56C Bannerughatta, Bengaluru, Karnataka, India",
  mapsLink: "https://www.google.com/maps/search/?api=1&query=RH7J%2B56C+Bannerughatta+Bengaluru",
  mapsEmbed: "https://www.google.com/maps?q=RH7J%2B56C+Bannerughatta+Bengaluru&output=embed",
  hours: "Open 24 hours, all 7 days",
};

export const waLink = (message) =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
export const callLink = () => `tel:${BUSINESS.phone}`;

// Add real customer reviews here. The section stays hidden while this list is empty.
// Example: { name: "Ravi K.", text: "Got 50 T-shirts printed overnight. Great quality.", item: "T-shirt printing" }
export const REVIEWS = [];

export const FAQ = [
  { q: "How do I place an order?", a: "Tap Buy on WhatsApp on any product, or fill the order form. Send your design and we confirm the price and timing with you." },
  { q: "What file formats can I send?", a: "JPG, PNG, PDF, CorelDRAW or Photoshop files work. No design yet? Tell us your idea and we can help create one." },
  { q: "Do you take bulk orders?", a: "Yes. T-shirts for teams, caps, ID cards, mugs and flex banners are all available in bulk. Message us for a quote." },
  { q: "Are you open late at night?", a: "Yes, Printsall is open 24 hours, all 7 days." },
  { q: "Where are you located?", a: "We are in Bannerughatta, Bengaluru. Use the map in the Visit section for directions." },
];
