/**
 * Single source of truth for Chris Adventures Jinja.
 *
 * Confirmed business details supplied for this site:
 * Bujagali, Jinja, Uganda; +256 741 571 988; +256 769 755 228.
 */

export const business = {
  name: "Chris Adventures Jinja",
  legalName: "Chris Adventures Jinja",
  category: "Adventure tourism provider",
  tagline: "Adrenaline on the Nile. Slow days by the river.",
  phoneDisplay: "0741 571988",
  phoneIntl: "+256741571988",
  whatsapp: "256741571988",
  alternatePhoneDisplay: "+256 769 755 228",
  alternatePhoneIntl: "+256769755228",
  street: "Bujagali",
  city: "Jinja",
  country: "Uganda",
  plusCode: "Bujagali, Jinja, Uganda",
  lat: 0.508,
  lng: 33.206,
  mapZoom: 14,
  hours: "Contact us for availability",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Chris+Adventures+Jinja+Bujagali",
} as const;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${business.lat},${business.lng}`;

export const mapEmbedUrl = `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${business.lat},${business.lng}!6i${business.mapZoom}!3m1!1sen!5m1!1sen`;

export function whatsappUrl(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

const photos = {
  water: "/photos/boat-channel.jpg",
  waterWide: "/photos/boat-large-wide.jpg",
  landscape: "/photos/kazinga-herd-panorama.jpg",
  people: "/photos/community-visit.jpg",
  vehicle: "/photos/vehicle-open-side.jpg",
  river: "/photos/boat-cloudy.jpg",
  wildlife: "/photos/elephant-road-crossing.jpg",
} as const;

export const experiences = [
  {
    n: "01",
    name: "White water rafting",
    price: "Ask for a quote",
    duration: "River Nile",
    note: "Adrenaline-filled",
    schedule: [{ time: "Ask about availability", label: null }],
    blurb:
      "Navigate the roaring rapids of the Nile with a crew that keeps the day exciting, social, and well looked after.",
    photo: photos.water,
    alt: "A boat moving across Uganda's river water",
    photos: null,
  },
  {
    n: "02",
    name: "Kayaking",
    price: "Ask for a quote",
    duration: "River Nile",
    note: "For different experience levels",
    schedule: null,
    blurb:
      "Read the current, take on the river, and see the Nile from the seat of your own kayak.",
    photo: photos.waterWide,
    alt: "A wide river scene in Uganda",
    photos: null,
  },
  {
    n: "03",
    name: "Tubing",
    price: "Ask for a quote",
    duration: "Flat water or white water",
    note: "Choose your pace",
    schedule: null,
    blurb:
      "Float the flat water or choose the white water version — an easygoing way to spend time on the Nile.",
    photo: photos.river,
    alt: "A calm stretch of river under a wide sky",
    photos: null,
  },
  {
    n: "04",
    name: "Zip lining",
    price: "Ask for a quote",
    duration: "Forest and river views",
    note: "High above the ground",
    schedule: null,
    blurb:
      "Soar above the forests and river views for a different perspective on the Bujagali landscape.",
    photo: photos.landscape,
    alt: "A wide green landscape in Uganda",
    photos: null,
  },
] as const;

export const activities = [
  {
    n: "05",
    name: "Bungee jumping",
    meta: "Conquer the height · Over the Nile",
    blurb:
      "Take the leap and turn a view of the Nile into the story you came to Jinja to tell.",
    photo: photos.river,
  },
  {
    n: "06",
    name: "Quad biking",
    meta: "Scenic tracks · Local trails",
    blurb:
      "Explore the tracks around Jinja with the freedom to get off the main road and into the landscape.",
    photo: photos.vehicle,
  },
  {
    n: "07",
    name: "Horse riding",
    meta: "Local trails · River country",
    blurb:
      "Take the slower route through the scenery and local trails around Bujagali and Jinja.",
    photo: photos.people,
  },
  {
    n: "08",
    name: "Boat cruises",
    meta: "Relaxed days · River Nile",
    blurb:
      "Trade the rapids for a calm cruise and let the river set the pace.",
    photo: photos.waterWide,
  },
  {
    n: "09",
    name: "Fishing trips",
    meta: "On the Nile · Guided outings",
    blurb:
      "Spend time on the water with a fishing outing arranged around your preferred pace and interests.",
    photo: photos.water,
  },
  {
    n: "10",
    name: "Source of the Nile tours",
    meta: "Jinja landmark · River stories",
    blurb:
      "Enjoy a boat tour to the Source of the Nile and make space for the history, water, and views along the way.",
    photo: photos.landscape,
  },
] as const;

export const gallery = [
  {
    src: photos.water,
    alt: "A boat on Uganda's river water",
    caption: "The Nile is the main event",
    span: "wide",
  },
  {
    src: photos.river,
    alt: "River water beneath a changing sky",
    caption: "Choose your pace",
    span: "tall",
  },
  {
    src: photos.landscape,
    alt: "A broad green Uganda landscape",
    caption: "Bujagali, Jinja",
    span: "tall",
  },
  {
    src: photos.people,
    alt: "Travellers meeting local people in Uganda",
    caption: "More than a quick thrill",
    span: "wide",
  },
  {
    src: photos.wildlife,
    alt: "A wildlife scene in Uganda",
    caption: "There is always more to see",
    span: "wide",
  },
  {
    src: photos.vehicle,
    alt: "An open vehicle ready for an outdoor excursion",
    caption: "Take the scenic route",
    span: "tall",
  },
] as const;

export const reviews = [
  {
    author: "River days",
    meta: "White water · Kayaking · Tubing",
    summary:
      "Start with the Nile: roaring rapids when you want the rush, flat water when you want to slow down, and plenty of ways to make the day your own.",
  },
  {
    author: "High above Bujagali",
    meta: "Zip lining · Bungee jumping",
    summary:
      "For the moments that make your stomach flip — move through the forest canopy or take on the height above the river.",
  },
  {
    author: "A slower kind of adventure",
    meta: "Cruises · Fishing · Source of the Nile",
    summary:
      "Not every good day needs a rapid. Choose a boat cruise, a fishing trip, or a relaxed tour to the Source of the Nile.",
  },
] as const;

export const goodToKnow = [
  {
    k: "Based in Bujagali",
    v: "Chris Adventures Jinja is based in Bujagali, Jinja — right where river days and outdoor adventures begin.",
  },
  {
    k: "Pick your intensity",
    v: "Choose from white water, high-altitude thrills, scenic tracks, or relaxed time on the river.",
  },
  {
    k: "Local trails",
    v: "Quad biking and horse riding take you beyond the main road and into the scenery around Jinja.",
  },
  {
    k: "Talk to the team",
    v: "Call or WhatsApp with your dates, group size, and the kind of day you want to have.",
  },
] as const;

export const accessibility = [
  "Activities for different comfort levels",
  "Flat water and white water tubing options",
  "Relaxed boat cruises and fishing trips",
  "Private trip planning by WhatsApp",
] as const;
