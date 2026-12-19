// All business facts live here. Source: the shop's Google Maps listing as supplied by the developer.
export const business = {
  name: 'The City of Angels Tattoo',
  category: 'Tattoo shop',
  street: '663 Georges Rd',
  locality: 'North Brunswick Township',
  region: 'NJ',
  postalCode: '08902',
  country: 'United States',
  phoneDisplay: '+1 732-207-4680',
  phoneHref: 'tel:+17322074680',
  timeZone: 'America/New_York',
  // Facebook / Instagram / WhatsApp: none supplied, so none shown.
  socials: [],
}
business.addressLine = `${business.street}, ${business.locality}, ${business.region} ${business.postalCode}`
business.directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name} ${business.addressLine}`,
)}`

// Index = day of week, 0 = Sunday. Times are 24h; close 24 means midnight.
// Thursday: the listing showed only holiday hours for 24 Dec, so regular Thursday is assumed to match the other days. VERIFY.
const daily = { open: 10, close: 24 }
export const hours = [0, 1, 2, 3, 4, 5, 6].map(() => daily)
export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const services = [
  { title: 'Freehand and custom designs', text: 'Bring an idea, a sketch or a few references and talk it through with the shop. Designs can be drawn directly on the skin.' },
  { title: 'Black and grey', text: 'Smooth shading for portraits, animals, lettering and roses.' },
  { title: 'Colour work', text: 'Full-colour pieces, from birds and flowers to larger scenes.' },
  { title: 'Lettering and fine line', text: 'Script names, small symbols and delicate line drawings.' },
]
