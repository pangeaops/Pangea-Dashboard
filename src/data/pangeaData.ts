export const INCLUSIONS_TEXT =
  "Local Beers (Panama & Cristal), Assorted Drinks (Coca-Cola, Coke Zero, Ginger Ale, Tonic Water, Sparkling/Still Water), Fresh Fruits, and Caribbean Snacks (Empanadas filled with meat, pineapple, or plantain — Pati, Pinetart, Plantintart).";

export const EXTERNAL_TOOLS = {
  bioCalendar: {
    name: "Bio Calendar",
    url: "https://biocalendar.netlify.app/",
    desc: "Check New Moon & Low-Light Bioluminescence tour windows",
  },
  quoteGenerator: {
    name: "Quote Generator",
    url: "https://pangea-quotegenerator.netlify.app/",
    desc: "Build and export official Pangea client proposals",
  },
  ratesPdf2027: {
    name: "2027 Rates PDF",
    url: "/assets/aistudio/PANGEA_RATES_2027_58397e00.pdf",
    desc: "Official Pangea Bocas 2027 Price Manual & Policies",
  },
};

export const COMPANY_PAYMENT_INFO = {
  legalName: "Pangea Bocas S.R.L",
  ruc: "155751831-2-2024 DV: 54",
  bank: "Banco General — Cuenta Ahorro",
  account: "04-70-96-721387-0",
  proofEmail: "hello@pangeabocas.com",
  frontDesk: {
    email: "info@pangeabocas.com",
    phones: "+507 760 8024 / +507 760 8025",
    whatsapp: "+507 6965 6029",
  },
  operations: {
    email: "hello@pangeabocas.com",
    phone: "+507 760 80 24 EXT 105",
    whatsapp: "+507 6422 9300",
  },
  cancellationPolicy: [
    "Pre-paid reservations must be paid at least 48 hours prior to service (Next-day / Same-day must pay before departure).",
    "48+ hours advance written cancellation to info@pangeabocas.com: 100% full refund.",
    "24 hours prior to service: 50% refund of total amount paid.",
    "Less than 24 hours, same-day, or no-show: Non-refundable.",
    "PayPal payments: Buyer covers transaction fees. Credit Cards (Visa/MC/Amex) require signed authorization form.",
  ],
  recommendedAges: [
    { activity: "Boat Tours & Fishing", range: "2 to 75 years" },
    { activity: "Sunset Cruise", range: "Adults only, 18 to 75 years" },
    { activity: "Bar Crawl", range: "Adults only, 18 to 75 years" },
    { activity: "Ocean Kayak & Snorkel", range: "4 to 75 years" },
    { activity: "Stand-Up Paddle", range: "10 to 65 years" },
    { activity: "Nature Hike", range: "2 to 75 years" },
  ],
};

export interface TourismConcept {
  id: string;
  title: string;
  summary: string;
  content: string;
}

export const TOURISM_CONCEPTS: TourismConcept[] = [
  {
    id: "b2c-b2b",
    title: "B2C vs. B2B",
    summary: "Direct tourist sales vs. agency & hotel distribution",
    content:
      "B2C (Business to Consumer) is when we sell directly to the tourist (e.g., a walk-in or website booking). We charge the full 'Rack Rate'. B2B (Business to Business) is when an agency or hotel sells for us. We charge them the 'Net Rate', and they keep the difference (Commission).",
  },
  {
    id: "rates",
    title: "Understanding Rates",
    summary: "Rack Rate - Net Rate = Commission",
    content:
      "RACK RATE: The public price. Never sell below this to a direct client. NET RATE: The price Pangea MUST receive. COMMISSION: The fee paid to the seller (Agency/Hotel). Formula: Rack Rate - Net Rate = Commission.",
  },
  {
    id: "fit-private",
    title: "FIT vs. Private",
    summary: "Shared ticket departures vs. full boat charters",
    content:
      "FIT (Flexible Independent Traveler): These are 'Open/Shared' tours. People buy a ticket and share the boat with strangers. Min 6 pax to operate (8 pax for Escudo FIT). PRIVATE: The client 'buys the boat'. Price is flat for the base pax (6, 8, or 10 depending on boat/tour). Guaranteed privacy and flexibility.",
  },
];

export interface TrainingResource {
  id: string;
  category: string;
  title: string;
  link: string;
  duration: string;
  minutes: number;
  focus: string;
  cost: string;
  tip: string;
}

export const TRAINING_RESOURCES: TrainingResource[] = [
  {
    id: "rezdy",
    category: "Operations System",
    title: "Rezdy Supplier Onboarding",
    link: "https://support.rezdy.com/hc/en-us/articles/19867747792924",
    duration: "~2 Hours",
    minutes: 120,
    focus: "Reservation Input & Manifests",
    cost: "Free / Internal",
    tip: "Skip the 'Masterclass'. Focus on Chapter 1.2 (Details) & 2.1 (Creating Sessions). Check the Manifest & Bio Calendar daily for upcoming Bioluminescence tours.",
  },
  {
    id: "quickbooks",
    category: "Finance / Admin",
    title: "QuickBooks 2026 Invoicing",
    link: "https://www.youtube.com/watch?v=hthb_jsurok",
    duration: "20 Mins",
    minutes: 20,
    focus: "Invoice Entry",
    cost: "Free",
    tip: "You don't need to be an accountant. Focus on selecting the correct 'Product/Service' (e.g., Coral Restoration) to keep our reporting clean.",
  },
  {
    id: "unwto",
    category: "Customer Experience",
    title: "UNWTO: Service in Tourism",
    link: "https://www.unwto-tourismacademy.ie.edu/product/servicio-al-cliente-en-el-sector-turismo",
    duration: "5 Modules",
    minutes: 150,
    focus: "Luxury Guest Orientation",
    cost: "Free Audit",
    tip: "This is the 'Gold Standard'. Pay attention to the journey mapping sections to understand our high-end service pivot.",
  },
  {
    id: "safetyculture",
    category: "Hospitality Skills",
    title: "SafetyCulture Guest Service",
    link: "https://safetyculture.com/library/hospitality/guest-service-in-hospitality-and-tourism",
    duration: "1 Hour",
    minutes: 60,
    focus: "Handling Complaints",
    cost: "Free",
    tip: "Mobile-friendly course! Great for guides to complete on their phone during downtime or boat transit.",
  },
  {
    id: "excel",
    category: "Data Management",
    title: "GoSkills Excel Crash Course",
    link: "https://www.goskills.com/course/learn-excel-tutorial",
    duration: "1.5 Hours",
    minutes: 90,
    focus: "Sorting & Basic Formulas",
    cost: "Free / Cert",
    tip: "Essential for managing manifests and simple math. Focus on sorting lists and sum formulas.",
  },
  {
    id: "airtable",
    category: "Advanced Data",
    title: "Airtable Academy",
    link: "https://academy.airtable.com/",
    duration: "1 Hour",
    minutes: 60,
    focus: "Relational Databases",
    cost: "Free / Cert",
    tip: "Learn how to link 'Customers' to 'Tours'. This is how we move beyond simple spreadsheets.",
  },
];

export interface CommissionTier {
  id: string;
  range: string;
  min: number;
  max: number | null;
  percentLabel: string;
  rate: number;
  note: string;
}

export const COMMISSION_TIERS: CommissionTier[] = [
  { id: "tier-0", range: "$0 – $2,999", min: 0, max: 2999.99, percentLabel: "0%", rate: 0, note: "Base Target not met" },
  { id: "tier-1", range: "$3,000 – $5,999", min: 3000, max: 5999.99, percentLabel: "5%", rate: 0.05, note: "Starter Tier" },
  { id: "tier-2", range: "$6,000 – $8,999", min: 6000, max: 8999.99, percentLabel: "10%", rate: 0.10, note: "Performance Tier" },
  { id: "tier-3", range: "$9,000 – $11,999", min: 9000, max: 11999.99, percentLabel: "15%", rate: 0.15, note: "High Achiever" },
  { id: "tier-4", range: "$12,000 – $14,999", min: 12000, max: 14999.99, percentLabel: "20%", rate: 0.20, note: "Top Producer" },
  { id: "tier-5", range: "$15,000+", min: 15000, max: null, percentLabel: "BONUS", rate: 0.25, note: "Manager Approval" },
];

export interface WhatsAppTemplate {
  id: string;
  title: string;
  context: string;
  text: string;
}

export interface EmailTemplate {
  id: string;
  title: string;
  subject: string;
  body: string;
}

export const COMMUNICATION_TEMPLATES: {
  whatsapp: WhatsAppTemplate[];
  email: EmailTemplate[];
} = {
  whatsapp: [
    {
      id: "wa-info",
      title: "1. Info Request (Before Booking)",
      context: "Send this to gather necessary details before issuing a payment link.",
      text: `To finalize your reservation, could you please provide:

👤 Full Name (Lead Guest)
📧 Email Address
📱 Phone Number
👥 Total Number of Passengers
⚕️ Medical Info / Allergies (Very Important)
👶 Ages of children (if applicable)

Once we have this, we will send you the confirmation details! 🚤`,
    },
    {
      id: "wa-payment",
      title: "2. Payment Link Request",
      context: "Send to secure the booking before confirmation (48h pre-paid policy).",
      text: `Hola! 👋

Here is the secure payment link for Order #[Order Number]:
💳 [Insert Payment Link]

Please complete the payment to confirm your booking (at least 48 hours prior to departure). Once received, please send proof to hello@pangeabocas.com and we will issue your final boarding pass! 🎟️`,
    },
    {
      id: "wa-confirm",
      title: "3. Booking Confirmation",
      context: "Send immediately after payment.",
      text: `Hola [Guest Name]! 🌊 This is [Staff Name] from Pangea Bocas.

We are thrilled to confirm your adventure! 🚤

📅 *Date:* [Date]
⏰ *Meeting Time:* [Time]
📍 *Location:* Pangea Front Desk, Isla Colón
🗺️ *Find us:* [Insert Google Maps Link]

🎒 *Tour:* [Tour Name]

⚓ *Pick-up Policy:*
• **Shared/Open Tours:** Meeting point is Pangea Office. Hotel pick-up has an extra charge.
• **Private Tours:** Pick-up is INCLUDED. Please confirm your hotel dock.

✅ *INCLUDED:* ${INCLUSIONS_TEXT}

Please arrive 15 minutes early for check-in. Don't forget your sunscreen! ☀️`,
    },
    {
      id: "wa-waiver",
      title: "4. Waiver & Manifest (Mandatory)",
      context: "REQUIRED for Day Trips, Privates, Rentals & Fishing. Send after confirmation.",
      text: `Order Confirmed! ✅

To ensure a smooth departure with the Port Authority, please complete these two steps:

1. 📝 **Sign Waiver:** Please sign the online waiver here: [Insert Link]

2. 📋 **Passenger Manifest:** We need the following for **ALL** passengers on board:
   - Full Name
   - Age
   - ID or Passport Number
   - Nationality

⚠️ *Please also let us know your departure info if you are leaving the island immediately after the tour.*

Thank you!`,
    },
    {
      id: "wa-feedback",
      title: "5. Post-Tour Feedback",
      context: "Send 1 hour after the tour ends. Ask politely!",
      text: `Hola [Guest Name]! 🐢

We hope you had an unforgettable time exploring Bocas with us today! 🌊

It was a pleasure hosting you. If you enjoyed the service, our team would truly appreciate a review:

⭐ *TripAdvisor:* [Link]
⭐ *Google:* [Link]

Safe travels and we hope to see you again! 💙`,
    },
    {
      id: "wa-pricing",
      title: "Pricing Inquiry (General)",
      context: "Reply to 'How much is the Zapatilla tour?'",
      text: `Hola! Thanks for reaching out to Pangea. 🌴

For the [Tour Name], our rate is $[Rack Rate] per person.

This is a premium experience that includes:
✅ ${INCLUSIONS_TEXT}
✅ Snorkel gear & towels
✅ Captain & Guide

Would you like to book a shared tour or a private boat for your group? 🚤`,
    },
    {
      id: "wa-weather",
      title: "Weather Cancellation",
      context: "Send if Port Captain closes navigation.",
      text: `Hello [Guest Name], this is Pangea Bocas. ⚠️

Safety is our #1 priority. Due to [High Winds/Rough Seas], the Port Captain has restricted navigation today.

Regrettably, we must cancel/reschedule your tour. 🛑

*Options:*
1. Reschedule for [Next Date]
2. Full Refund

Please let us know your preference. We apologize but want to keep you safe! 🙏`,
    },
  ],
  email: [
    {
      id: "em-confirm",
      title: "Official Booking Confirmation",
      subject: "CONFIRMED: Your Pangea Bocas Adventure awaits! [Ref: #[Order Number]]",
      body: `Dear [Guest Name],

Thank you for choosing Pangea Bocas! Your reservation has been officially confirmed.

CONFIRMATION DETAILS
----------------------------------------
Activity: [Tour Name]
Date: [Date]
Departure Time: [Time]
Guests: [Number of Pax]
Meeting Point: Pangea Front Desk, Isla Colón
Google Maps: [Insert Google Maps Link]

PICK-UP INFORMATION
----------------------------------------
• Shared/Open Tours: Depart from Pangea Office. Hotel pick-up is available for an extra fee.
• Private Tours: Complimentary pick-up included. Please confirm your dock location.

INCLUDED IN YOUR EXPERIENCE
----------------------------------------
• ${INCLUSIONS_TEXT}
• Captain & Professional Guide
• Snorkel Gear & Towels
• Port Taxes & Insurance

WHAT TO BRING
----------------------------------------
• Swimwear & Change of clothes
• Reef-safe Sunscreen
• Hat and Sunglasses
• Camera & Cash

CANCELLATION POLICY
----------------------------------------
• 48+ hours in advance (written to info@pangeabocas.com): 100% refund
• 24 hours in advance: 50% refund
• Less than 24 hours or no-show: Non-refundable

Warm regards,

The Pangea Team
www.pangeabocas.com`,
    },
    {
      id: "em-feedback",
      title: "Post-Tour Thank You & Review Request",
      subject: "Thank you for exploring Bocas with Pangea! 🐢",
      body: `Dear [Guest Name],

We hope you're still feeling the island vibes! 🌴

Thank you for choosing Pangea Bocas for your adventure. It was our absolute pleasure to host you.

Our team works hard to create memorable experiences. If you have a moment, we would love to hear your feedback. A review helps our local guides and captains immensely:

Review us on TripAdvisor: [Link]
Review us on Google: [Link]

We hope to welcome you back to paradise soon.

Sincerely,

Customer Experience Team
Pangea Bocas`,
    },
    {
      id: "em-waiver",
      title: "Waiver & Passenger Manifest Request",
      subject: "ACTION REQUIRED: Passenger Details for Port Authority",
      body: `Dear [Guest Name],

Regarding your upcoming trip: [Tour Name] on [Date].

To comply with Panamanian Port Authority regulations for Day Trips, Private Charters, Boat Rentals, and Fishing Trips, we require the following information for **EVERY** passenger on board prior to departure:

PASSENGER MANIFEST
----------------------------------------
Please reply to this email with the following for EACH guest:
1. Full Name
2. Age
3. ID or Passport Number
4. Nationality

WAIVER & DEPARTURE INFO
----------------------------------------
• Please sign our digital waiver here: [Insert Link]
• If you are leaving Bocas del Toro immediately after the tour (boat or flight), please send us your departure time so we can manage the itinerary accordingly.

Thank you for your cooperation.

Sincerely,

Operations Team
Pangea Bocas`,
    },
    {
      id: "em-quote",
      title: "Price Quote / Proposal",
      subject: "Your Custom Quote: [Tour Name] with Pangea Bocas",
      body: `Dear [Guest Name],

Thank you for your interest in exploring Bocas del Toro with Pangea! Based on your request, here is our proposal:

OPTION 1: SHARED TOUR (FIT)
Tour: [Tour Name]
Rate: $[Rack Rate] per person
Includes: ${INCLUSIONS_TEXT}

OPTION 2: PRIVATE CHARTER
Boat: [Boat Name] (Private)
Rate: $[Private Rate] (Up to 6 guests)
*Extra guests: $[Extra Cost] pp
Benefits: Flexible schedule, private boat, personalized music/vibes.

Both options include our premium service, bathroom on board, and Starlink Wi-Fi.

Which option do you prefer? Let me know and I can send the secure payment link!

Best,

Reservations Team
Pangea Bocas`,
    },
  ],
};

export interface SalesPitch {
  id: string;
  title: string;
  category: "Day Trip" | "Clear Boat" | "Fishing" | "Trails & Culture";
  stops: string;
  hook: string;
  narrative: string;
  ecoHistory: string;
  wildlife: string;
}

export const SALES_PITCHES: SalesPitch[] = [
  {
    id: "bocas-explorer",
    title: "Bocas Explorer",
    category: "Day Trip",
    stops: "Playa Estrella, Isla Pájaro, La Piscina, Hospital Point",
    hook: "A journey through time and tides.",
    narrative:
      "This isn't just a tour; it's the 'greatest hits' of the archipelago. Available as Full Day (8 hrs, $1,605 private) or Half Day (5 hrs, $1,300 private). Add our VIP Private Beach BBQ option on the 6-hour Explorer VIP ($1,800).",
    ecoHistory:
      "Hospital Point gets its name from the old United Fruit Company hospital (1900s). Bird Island is a protected sanctuary for the Red-billed Tropicbird.",
    wildlife: "Starfish (Oreaster reticulatus), Tropicbirds, Frigatebirds, Reef Fish.",
  },
  {
    id: "snorkel-bocas",
    title: "Snorkel Bocas",
    category: "Day Trip",
    stops: "Zapatilla, Dolphins, Cayo Coral & Hospital Point",
    hook: "The underwater rainforest.",
    narrative:
      "Immerse yourself in the most vibrant ecosystems of the Caribbean. Full Day (8 hrs, $1,552 private) or Half Day Hollywood Starfish & Cayo Coral (5 hrs, $1,300 private). Optional Ziplining add-on ($60 pp).",
    ecoHistory:
      "Cayo Coral acts as a nursery for marine life. We practice 'Look but Don't Touch' to preserve delicate brain and elkhorn corals.",
    wildlife: "Parrotfish, Lobsters, Spotted Eagle Rays, Brain Coral, Nurse Sharks.",
  },
  {
    id: "bocas-seafari",
    title: "Bocas Seafari (Red Frog VIP)",
    category: "Day Trip",
    stops: "Sloths, Dolphins & Red Frog Beach (Add-on: Zipline $60 pp)",
    hook: "Jungle mystery meets luxury comfort.",
    narrative:
      "Start with wild dolphins in their natural habitat, spot sloths in the mangroves, and finish at Red Frog Beach. Available Full Day (8 hrs, $1,766) or Half Day (5 hrs, $1,300).",
    ecoHistory:
      "The Strawberry Poison-dart Frog (Oophaga pumilio) gets its toxicity from specific jungle ants. We strictly follow 'No Chase' rules in Dolphin Bay.",
    wildlife: "Bottlenose Dolphins, Strawberry Poison-dart Frogs, Three-toed Sloths.",
  },
  {
    id: "escudo-veraguas",
    title: "Escudo de Veraguas Expedition",
    category: "Day Trip",
    stops: "Full Day Remote Island (8:00 AM · 8 hrs)",
    hook: "A biological time capsule 9,000 years in the making.",
    narrative:
      "Panama's most remote Caribbean jewel. Private Charter up to 6 pax ($3,250 Rack / $2,925 Net · Extra pax $220) or Per-Person FIT (Min 8 pax, $450 Rack / $405 Net). Note: Strictly 10% partner commission.",
    ecoHistory:
      "Home to the critically endangered Pygmy Sloth found nowhere else on Earth and transparent mangrove lagoons bordering Ngäbe-Buglé waters.",
    wildlife: "Pygmy Sloth (Bradypus pygmaeus), Golden-collared Manakin, Snowy Egret.",
  },
  {
    id: "bocas-trails",
    title: "Bocas Trails, Chocolate & Oreba",
    category: "Trails & Culture",
    stops: "Wonderland Trails, Finca Montezuma Cacao, Oreba Ngäbe Community",
    hook: "Rainforest canopy, ancestral culture, and tree-to-truffle cacao.",
    narrative:
      "Combine guided jungle hikes in the Darklands with hands-on chocolate workshops ($1,750 Full Day; $1,320 Half Day) or cultural immersion led by the indigenous Ngäbe community ($1,200). Also ask about Monkey Adventure at Urraca Rescue Center + Zapatilla ($1,250).",
    ecoHistory:
      "Supports indigenous stewardship, cacao agroforestry, and primate rehabilitation at Urraca Rescue Center.",
    wildlife: "Rescued Monkeys, Poison-dart Frogs, Toucans, Sloths.",
  },
  {
    id: "island-bar-crawl",
    title: "Island Bar Crawl & Birthday Boat",
    category: "Day Trip",
    stops: "3 Island Bars + Welcome Shots / Birthday Cake & Champagne",
    hook: "Good vibes on the water.",
    narrative:
      "Visit 3 iconic over-the-water island bars (3 hrs, 4:30 PM, $1,200 private up to 6 pax; Adults 18+). Or celebrate with the Bocas Birthday Boat Tour (4 hrs, up to 8 pax, cake & champagne included, $1,450).",
    ecoHistory:
      "Over-the-water Caribbean stilt architecture designed to minimize seabed disturbance.",
    wildlife: "Spotted Eagle Rays gliding under floating decks at sunset.",
  },
  {
    id: "clear-sunset",
    title: "Clear Boat: Coral Town & Sunset",
    category: "Clear Boat",
    stops: "360° Isla Colón Coastline & Sloth Sighting",
    hook: "A window to the reef without getting wet.",
    narrative:
      "Coral Town Cruise ($54 FIT / $590 Private up to 8 pax) or Sunset Sloth & Music Cruise ($50 FIT / $535 Private). Remember: ONLY Day Private Clear Boat tours can get into the water!",
    ecoHistory:
      "Observe shallow coral heads and turtle grass beds that protect Isla Colón from coastal erosion.",
    wildlife: "Starfish, Needlefish, Snapper, Three-toed Sloths along the mangroves.",
  },
  {
    id: "clear-bio",
    title: "Clear Boat: Bioluminescence",
    category: "Clear Boat",
    stops: "Mangrove Lagoons (Night · Check Bio Calendar)",
    hook: "Glowing plankton beneath a 100% transparent hull.",
    narrative:
      "Night lagoon tour best operated during New Moon / Low-Light windows ($64 FIT / $642 Private up to 8 pax). Always verify moon visibility on the Bio Calendar before confirming!",
    ecoHistory:
      "Created by microscopic dinoflagellates that emit natural blue-green bioluminescence when disturbed.",
    wildlife: "Glowing Plankton (Dinoflagellates), nocturnal lagoon fish.",
  },
  {
    id: "fishing-pantera-grizzly",
    title: "Sportfishing: Pantera & Grizzly",
    category: "Fishing",
    stops: "Estuaries & Rivers (Pantera 27ft) · Offshore Reefs (Grizzly 35ft)",
    hook: "Agile jungle rivers or twin-350hp offshore pursuit.",
    narrative:
      "Pantera 27ft (up to 4 pax, $710.70–$1,124.70) handles shallow estuaries and 5-hour Strike Missions. Grizzly 35ft Boston Whaler (base 4 pax, max 8 pax, $1,618–$2,370.50) runs offshore for Tuna, Wahoo, and Dorado.",
    ecoHistory:
      "Best offshore seas Feb–May and Sep–Oct; heavy swells Dec–Jan. Flexible itineraries combine fishing with hidden snorkeling spots.",
    wildlife: "Snook, Snapper, Yellowfin Tuna, Wahoo, Dorado (Mahi Mahi).",
  },
];

export interface Boat {
  id: string;
  name: string;
  size: string;
  lengthFt: number;
  capacity: string;
  maxPax: number;
  hourlyRate: number;
  rate4h: number;
  rate6h: number;
  rate8h: number;
  minHours: number;
  basePax: number;
  extraPaxPrice: number;
  type: string;
  capability: "Charters" | "Fishing" | "Events" | "Clear Hull" | "Support";
  features: string[];
  desc: string;
}

export const BOATS: Boat[] = [
  {
    id: "la-veronica",
    name: "La Veronica",
    size: "32 ft",
    lengthFt: 32,
    capacity: "10 Pax",
    maxPax: 10,
    hourlyRate: 235.4,
    rate4h: 941.6,
    rate6h: 1412.4,
    rate8h: 1880.0,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Private Charters / Families",
    capability: "Charters",
    features: ["Certified Crew", "Bathroom", "Sound System", "Freshwater Supply", "Internet"],
    desc: "Versatile 32 ft charter boat for small groups and families. Up to 6 base pax included.",
  },
  {
    id: "sofia-anya",
    name: "Sofia Anya",
    size: "34 ft",
    lengthFt: 34,
    capacity: "12 Pax",
    maxPax: 12,
    hourlyRate: 257.0,
    rate4h: 1028.0,
    rate6h: 1542.0,
    rate8h: 2056.0,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Relaxing Excursions / Adventure",
    capability: "Charters",
    features: ["Certified Crew", "Bathroom", "Sound System", "Freshwater Supply", "Internet"],
    desc: "34 ft hull ideal for mid-sized groups seeking comfort, space, and onboard connectivity.",
  },
  {
    id: "la-beatriz",
    name: "La Beatriz",
    size: "39 ft",
    lengthFt: 39,
    capacity: "14 Pax",
    maxPax: 14,
    hourlyRate: 342.0,
    rate4h: 1368.0,
    rate6h: 2052.0,
    rate8h: 2736.0,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Coastal Cruising & Multi-Stop Charters",
    capability: "Charters",
    features: ["Certified Crew", "Bathroom", "Sound System", "Freshwater Supply", "Internet"],
    desc: "39 ft cruiser built for full-day comfort and longer archipelago routes.",
  },
  {
    id: "nana-del-mar",
    name: "Nana del Mar",
    size: "46 ft",
    lengthFt: 46,
    capacity: "40 Pax",
    maxPax: 40,
    hourlyRate: 470.0,
    rate4h: 1880.0,
    rate6h: 2820.0,
    rate8h: 3760.0,
    minHours: 4,
    basePax: 10,
    extraPaxPrice: 120,
    type: "Comfy Seats · Best for Families / Elders",
    capability: "Events",
    features: ["Comfy Cushion Seating", "Bathroom", "Sound System", "Freshwater Supply", "Internet"],
    desc: "46 ft flagship with cushioned seating for up to 40 guests. 2027 base rate covers up to 10 pax.",
  },
  {
    id: "emilia-del-mar",
    name: "Emilia del Mar",
    size: "46 ft",
    lengthFt: 46,
    capacity: "40 Pax",
    maxPax: 40,
    hourlyRate: 470.0,
    rate4h: 1880.0,
    rate6h: 2820.0,
    rate8h: 3760.0,
    minHours: 4,
    basePax: 10,
    extraPaxPrice: 120,
    type: "Plastic Seats · Best for Younger Groups / Party",
    capability: "Events",
    features: ["Party-Ready Deck", "Bathroom", "Sound System", "Freshwater Supply", "Internet"],
    desc: "46 ft sister flagship configured for energetic groups and events. 2027 base rate covers up to 10 pax.",
  },
  {
    id: "valentina-support",
    name: "Valentina Support Boat",
    size: "27 ft",
    lengthFt: 27,
    capacity: "Beach Setup Add-On",
    maxPax: 6,
    hourlyRate: 87.5,
    rate4h: 350.0,
    rate6h: 525.0,
    rate8h: 700.0,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 0,
    type: "Full Beach Setup · Kayaks & SUPs",
    capability: "Support",
    features: ["Chairs, Umbrellas & Tables", "Transparent Kayaks", "Stand Up Paddles"],
    desc: "27 ft support vessel delivering a full private beach setup, transparent kayaks, and SUPs ($750 full day to Tiburón/Escudo).",
  },
  {
    id: "clear-boat",
    name: "Pangea Clear Boat",
    size: "25 ft",
    lengthFt: 25,
    capacity: "10 Pax (Tour) / 8 Pax (Private)",
    maxPax: 10,
    hourlyRate: 235.0,
    rate4h: 590.0,
    rate6h: 590.0,
    rate8h: 642.0,
    minHours: 2,
    basePax: 8,
    extraPaxPrice: 80,
    type: "2-Hr Coral, Sunset & Bioluminescence",
    capability: "Clear Hull",
    features: ["100% Transparent Hull", "Dry Underwater Viewing", "Night Bio Ready"],
    desc: "25 ft transparent hull. Only DAY Private Clear Boat tours can get into the water (not shared options).",
  },
  {
    id: "pantera-panga",
    name: "Pantera — Custom Panga",
    size: "27 ft",
    lengthFt: 27,
    capacity: "4 Pax Max",
    maxPax: 4,
    hourlyRate: 140.59,
    rate4h: 710.7,
    rate6h: 917.7,
    rate8h: 1124.7,
    minHours: 4,
    basePax: 4,
    extraPaxPrice: 0,
    type: "Fishing · Jungle Rivers & Estuaries",
    capability: "Fishing",
    features: ["140 hp Suzuki", "10-inch Shallow Draft", "Cooler & Ice", "Recommended: 5h Strike Mission"],
    desc: "Custom-modified 27 ft Eduardoño-style panga. Agile and budget-friendly for shallow estuaries and fast reef runs.",
  },
  {
    id: "grizzly-sportfish",
    name: "Grizzly Boat — Express Sportfish",
    size: "35 ft",
    lengthFt: 35,
    capacity: "8 Pax Max (Base 4)",
    maxPax: 8,
    hourlyRate: 296.3,
    rate4h: 1618.0,
    rate6h: 1960.0,
    rate8h: 2370.5,
    minHours: 4,
    basePax: 4,
    extraPaxPrice: 50,
    type: "Offshore Express Sportfish",
    capability: "Fishing",
    features: ["Twin 350 hp Suzuki", "Boston Whaler Hull", "Full Cabin & Bathroom", "Tuna Tower & Radar"],
    desc: "37.5 ft Express Sportfish built for serious offshore anglers. Fuel included in pre-designed routes; extra guests $50 each.",
  },
];

export interface Destination {
  id: string;
  name: string;
  tag: string;
  zone: "Remote Reserve" | "National Park" | "Calm Lagoon" | "Open Ocean" | "Jungle & Surf";
  desc: string;
  highlights: string[];
  fauna: { name: string; detail: string }[];
  flora: string;
  talkingPoint: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "escudo",
    name: "Escudo de Veraguas",
    tag: "The Crown Jewel",
    zone: "Remote Reserve",
    desc: "A remote, isolated island formed by rising sea levels 9,000 years ago. It is a biological time capsule.",
    highlights: ["Turquoise waters", "Primary forests", "Indigenous Ngäbe-Buglé communities"],
    fauna: [
      {
        name: "Pygmy Sloth (Bradypus pygmaeus)",
        detail: "CRITICALLY ENDANGERED. Found ONLY here. Smaller than mainland sloths, feeds on mangroves.",
      },
      { name: "Golden-collared Manakin", detail: "Endemic subspecies found in the interior forests." },
      { name: "Snowy Egret", detail: "Often seen fishing in the shallow mangroves." },
    ],
    flora: "Unique mangrove forests that are transparent (no silt), primary rainforest with towering trees.",
    talkingPoint: "2027 Rule: Escudo de Veraguas pays 10% partner commission ONLY ($3,250 Private / $450 FIT Min 8 pax). Respect local communities and never touch wildlife.",
  },
  {
    id: "zapatilla",
    name: "Cayo Zapatilla (1 & 2)",
    tag: "National Marine Park",
    zone: "National Park",
    desc: "Two uninhabited islands surrounded by a coral reef ring. Part of the Bastimentos National Marine Park.",
    highlights: ["No buildings/infrastructure", "Pure white sand", "Turtle nesting sites"],
    fauna: [
      { name: "Hawksbill Turtle", detail: "Critically endangered. Zapatilla is a key nesting site (May–Nov)." },
      { name: "Leatherback Turtle", detail: "The largest sea turtle; occasionally nests here." },
      { name: "Parrotfish", detail: "Critical for reef health; seen while snorkeling." },
    ],
    flora: "Coconut palms, Sea Grapes (Coccoloba uvifera), and Almond trees offering natural shade.",
    talkingPoint: "These islands are locally known as the 'Footprint Islands' because legend says they were formed by the feet of God.",
  },
  {
    id: "starfish-beach",
    name: "Starfish Beach (Playa Estrella)",
    tag: "Family Favorite",
    zone: "Calm Lagoon",
    desc: "A lagoon-like beach on the leeward side of Isla Colón. Famous for its calm, shallow waters.",
    highlights: ["Paddleboarding", "Local food shacks", "Shallow entry"],
    fauna: [
      {
        name: "Red Cushion Sea Star (Oreaster reticulatus)",
        detail: "DO NOT TOUCH. Lifting them out of water causes embolisms and death.",
      },
      { name: "Stingrays", detail: "Often glide through the shallow grass beds." },
    ],
    flora: "Backed by lush jungle and mangroves that prevent erosion.",
    talkingPoint: "Strict Rule: Starfish must remain underwater at all times. Photos must be taken through the water.",
  },
  {
    id: "bird-island",
    name: "Bird Island (Isla Pájaro)",
    tag: "Audubon Paradise",
    zone: "Open Ocean",
    desc: "A rocky formation in the open ocean. We do not dock; we circle to observe the nesting colonies.",
    highlights: ["Dramatic cliffs", "Ocean swell", "Nesting birds"],
    fauna: [
      {
        name: "Red-billed Tropicbird (Phaethon aethereus)",
        detail: "The STAR. Panama's only nesting site for this species. Look for the long tail streamers.",
      },
      { name: "Brown Booby", detail: "Large seabirds often seen diving for fish." },
      { name: "Magnificent Frigatebird", detail: "The 'pirates of the sky' with large wingspans." },
    ],
    flora: "Hardy scrub vegetation clinging to cliffs, resistant to salt spray.",
    talkingPoint: "This island is crucial for bird reproduction. The geology is spectacular—look for the natural archways.",
  },
  {
    id: "dolphin-bay",
    name: "Dolphin Bay (Bahía Delfines)",
    tag: "Lagoon Ecosystem",
    zone: "Calm Lagoon",
    desc: "A calm bay surrounded by mangroves, acting as a nursery for marine life and a home for dolphins.",
    highlights: ["Calm waters", "Jellyfish alley", "Mangrove tunnels"],
    fauna: [
      { name: "Bottlenose Dolphin", detail: "A semi-resident pod. They do not migrate, they live here year-round." },
      { name: "Upside-down Jellyfish (Cassiopea)", detail: "Found on the muddy bottom, filtering water." },
    ],
    flora: "Red Mangroves (Rhizophora mangle) with prop roots that shelter juvenile fish.",
    talkingPoint: "We follow strict 'No Chase' policies. We put the engine in neutral and let the dolphins come to us if they choose.",
  },
  {
    id: "red-frog",
    name: "Red Frog Beach",
    tag: "Jungle & Surf",
    zone: "Jungle & Surf",
    desc: "Located on Bastimentos. A surf beach backed by deep jungle. We access via the calm marina side.",
    highlights: ["La Rosa Beach Club", "Surfing breaks", "Jungle trails"],
    fauna: [
      {
        name: "Strawberry Poison-dart Frog (Oophaga pumilio)",
        detail: "Tiny (fingernail size). The Bastimentos morph is typically red with black spots.",
      },
      { name: "Three-toed Sloth", detail: "Often seen in the Cecropia trees along the path." },
      { name: "White-faced Capuchin Monkey", detail: "Intelligent and active in the canopy." },
    ],
    flora: "Heliconias, Ginger flowers, and massive canopy trees.",
    talkingPoint:
      "While the frogs are 'poisonous', they lose toxicity in captivity because their poison comes from the ants they eat in this specific jungle.",
  },
];

export type RateCategory2027 =
  | "Boat Rentals"
  | "Full Day & Escudo"
  | "Half Day & Specials"
  | "Romantic Cruises"
  | "Bocas Trails"
  | "Clear Boat"
  | "Sportfishing"
  | "VIP & Transfers";

export interface RateItem2027 {
  id: string;
  name: string;
  category: RateCategory2027;
  duration: string;
  paxRule: string;
  rack: number;
  net: number;
  extraPax?: number;
  notes: string;
  commissionCap10?: boolean;
}

export const RATES_2027: RateItem2027[] = [
  // Boat Rentals (Page 5)
  { id: "r27-veronica-4", name: "La Veronica 32ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Up to 6 pax", rack: 941.6, net: 800.36, extraPax: 120, notes: "Extra hr $235.40 · Max 10 pax" },
  { id: "r27-veronica-6", name: "La Veronica 32ft (6 hrs)", category: "Boat Rentals", duration: "6 hrs", paxRule: "Up to 6 pax", rack: 1412.4, net: 1200.54, extraPax: 120, notes: "Extra hr $235.40 · Max 10 pax" },
  { id: "r27-veronica-8", name: "La Veronica 32ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 1880.0, net: 1598.0, extraPax: 120, notes: "Extra hr $235.40 · Max 10 pax" },
  { id: "r27-sofia-4", name: "Sofia Anya 34ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Up to 6 pax", rack: 1028.0, net: 873.8, extraPax: 120, notes: "Extra hr $257.00 · Max 12 pax" },
  { id: "r27-sofia-6", name: "Sofia Anya 34ft (6 hrs)", category: "Boat Rentals", duration: "6 hrs", paxRule: "Up to 6 pax", rack: 1542.0, net: 1310.7, extraPax: 120, notes: "Extra hr $257.00 · Max 12 pax" },
  { id: "r27-sofia-8", name: "Sofia Anya 34ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 2056.0, net: 1747.6, extraPax: 120, notes: "Extra hr $257.00 · Max 12 pax" },
  { id: "r27-beatriz-4", name: "La Beatriz 39ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Up to 6 pax", rack: 1368.0, net: 1162.8, extraPax: 120, notes: "Extra hr $342.00 · Max 14 pax" },
  { id: "r27-beatriz-6", name: "La Beatriz 39ft (6 hrs)", category: "Boat Rentals", duration: "6 hrs", paxRule: "Up to 6 pax", rack: 2052.0, net: 1744.2, extraPax: 120, notes: "Extra hr $342.00 · Max 14 pax" },
  { id: "r27-beatriz-8", name: "La Beatriz 39ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 2736.0, net: 2325.6, extraPax: 120, notes: "Extra hr $342.00 · Max 14 pax" },
  { id: "r27-nana-4", name: "Nana del Mar 46ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Up to 10 pax", rack: 1880.0, net: 1598.0, extraPax: 120, notes: "Comfy seats (Families) · Extra hr $470" },
  { id: "r27-nana-8", name: "Nana del Mar 46ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Up to 10 pax", rack: 3760.0, net: 3196.0, extraPax: 120, notes: "Comfy seats (Families) · Max 40 pax" },
  { id: "r27-emilia-4", name: "Emilia del Mar 46ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Up to 10 pax", rack: 1880.0, net: 1598.0, extraPax: 120, notes: "Plastic seats (Party/Groups) · Extra hr $470" },
  { id: "r27-emilia-8", name: "Emilia del Mar 46ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Up to 10 pax", rack: 3760.0, net: 3196.0, extraPax: 120, notes: "Plastic seats (Party/Groups) · Max 40 pax" },
  { id: "r27-valentina-4", name: "Valentina Support Boat (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Beach Setup", rack: 350.0, net: 297.5, notes: "Chairs, umbrellas, kayaks & SUPs · Extra hr $87.50" },
  { id: "r27-valentina-8", name: "Valentina Support Boat (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Beach Setup", rack: 700.0, net: 595.0, notes: "Full day beach setup + water toys" },

  // Full Day & Escudo (Page 6)
  { id: "r27-escudo-priv", name: "Escudo de Veraguas (Private)", category: "Full Day & Escudo", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 3250.0, net: 2925.0, extraPax: 220, notes: "8:00 AM · STRICTLY 10% Commission", commissionCap10: true },
  { id: "r27-escudo-fit", name: "Escudo de Veraguas (Per Person)", category: "Full Day & Escudo", duration: "8 hrs", paxRule: "Min 8 pax", rack: 450.0, net: 405.0, notes: "8:00 AM · STRICTLY 10% Commission", commissionCap10: true },
  { id: "r27-snorkel-fd", name: "Snorkel Bocas (Full Day)", category: "Full Day & Escudo", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 1552.0, net: 1319.2, extraPax: 120, notes: "Zapatilla, Dolphins, Cayo Coral, Hospital Pt · +Zipline $60pp" },
  { id: "r27-explorer-fd", name: "Bocas Explorer (Full Day)", category: "Full Day & Escudo", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 1605.0, net: 1364.25, extraPax: 120, notes: "Playa Estrella, Bird Island, La Piscina, Hospital Pt" },
  { id: "r27-explorer-vip", name: "Bocas Explorer VIP", category: "Full Day & Escudo", duration: "6 hrs", paxRule: "Up to 6 pax", rack: 1800.0, net: 1530.0, extraPax: 120, notes: "Estrella, Bird Island, Private Beach BBQ & Activities" },
  { id: "r27-seafari-fd", name: "Bocas Seafari (Full Day)", category: "Full Day & Escudo", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 1766.0, net: 1501.1, extraPax: 120, notes: "Sloths, Dolphins & Red Frog Beach · +Zipline $60pp" },

  // Half Day & Specials (Page 7)
  { id: "r27-hd-snorkel", name: "Snorkel Bocas (Half Day)", category: "Half Day & Specials", duration: "5 hrs", paxRule: "Up to 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "Hollywood Starfish & Snorkel Cayo Coral" },
  { id: "r27-hd-explorer", name: "Bocas Explorer (Half Day)", category: "Half Day & Specials", duration: "5 hrs", paxRule: "Up to 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "Playa Estrella + Isla Pájaro" },
  { id: "r27-hd-basti", name: "Basti Town Tour (Half Day)", category: "Half Day & Specials", duration: "5 hrs", paxRule: "Up to 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "Old Bank + Snorkel Hospital Point + Red Frog" },
  { id: "r27-hd-seafari", name: "Bocas Seafari (Half Day)", category: "Half Day & Specials", duration: "5 hrs", paxRule: "Up to 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "Sloths + Snorkeling + Red Frog" },
  { id: "r27-barcrawl", name: "Island Bar Crawl (Private)", category: "Half Day & Specials", duration: "3 hrs", paxRule: "Up to 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "4:30 PM · 3 Island Bars + Drinks + Welcome Shots" },
  { id: "r27-birthday", name: "Bocas Birthday Boat Tour", category: "Half Day & Specials", duration: "4 hrs", paxRule: "Up to 8 pax", rack: 1450.0, net: 1232.5, extraPax: 120, notes: "9 AM / 2 PM · Personalized Tour + Cake + Champagne" },

  // Romantic Cruises (Page 7)
  { id: "r27-rom-std", name: "Standard Cruise (Cruise in Love)", category: "Romantic Cruises", duration: "4 hrs", paxRule: "Couple / Private", rack: 1300.0, net: 1105.0, notes: "Beach Setup + Picnic Estándar (charcuterie, chocolates, sparkling wine)" },
  { id: "r27-rom-emerald", name: "Emerald Cruise (Cruise in Love)", category: "Romantic Cruises", duration: "4 hrs", paxRule: "Couple / Private", rack: 1500.0, net: 1275.0, notes: "Beach Setup + 3-Course Dinner at OM Cafe" },
  { id: "r27-rom-gold", name: "Gold Cruise (Cruise in Love)", category: "Romantic Cruises", duration: "4 hrs", paxRule: "Couple / Private", rack: 1600.0, net: 1360.0, notes: "Beach Setup + 3-Course Dinner at La Coralina" },
  { id: "r27-rom-sunset", name: "Sunset in Love", category: "Romantic Cruises", duration: "3 hrs", paxRule: "Couple / Private", rack: 1200.0, net: 1020.0, notes: "3:00 PM · Dolphins + Sunset Tour" },
  { id: "r27-rom-clear", name: "Clearly in Love", category: "Romantic Cruises", duration: "2 hrs", paxRule: "Couple / Private", rack: 420.0, net: 357.0, notes: "Clear Boat Tour + Picnic Basket" },

  // Bocas Trails & Monkey Adventure (Page 8)
  { id: "r27-trails-fd", name: "Bocas Trails Full Day", category: "Bocas Trails", duration: "8 hrs", paxRule: "Up to 6 pax", rack: 1750.0, net: 1487.5, extraPax: 140, notes: "8:00 AM · Wonderland Trails + Local Lunch + Montezuma Chocolate" },
  { id: "r27-trails-choc", name: "Bocas Trails Chocolate Tour (Half Day)", category: "Bocas Trails", duration: "5 hrs", paxRule: "Up to 6 pax", rack: 1320.0, net: 1122.0, extraPax: 120, notes: "8 AM / 1 PM · Finca Montezuma 'Tree to Truffle' Workshop" },
  { id: "r27-trails-wonder", name: "Wonderland Trails Trek (Half Day)", category: "Bocas Trails", duration: "5 hrs", paxRule: "Up to 6 pax", rack: 1320.0, net: 1122.0, extraPax: 120, notes: "8 AM / 1 PM · Guided Caribbean jungle trek" },
  { id: "r27-trails-oreba", name: "Bocas Trails Oreba Experience", category: "Bocas Trails", duration: "5–6 hrs", paxRule: "Up to 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "8 AM / 1 PM · Guided by indigenous Ngäbe community" },
  { id: "r27-trails-redfrog", name: "Bocas Trails Red Frog Tour", category: "Bocas Trails", duration: "6 hrs", paxRule: "Up to 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "9:30 AM · Canopy, Tierra Encanto & Reef Snorkel" },
  { id: "r27-trails-river", name: "Bocas River Safari", category: "Bocas Trails", duration: "5–6 hrs", paxRule: "Up to 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "8 AM / 1 PM · River & cultural ecological tour" },
  { id: "r27-monkey", name: "Monkey Adventure", category: "Bocas Trails", duration: "5–6 hrs", paxRule: "Up to 6 pax", rack: 1250.0, net: 1062.5, extraPax: 120, notes: "8:00 AM · Urraca Rescue Center + Zapatilla + Cayo Coral" },

  // Clear Boat (Page 10)
  { id: "r27-cb-sh-coral", name: "Clear Boat: Coral Town Cruise (Shared)", category: "Clear Boat", duration: "2 hrs", paxRule: "Min 6 / Max 10", rack: 54.0, net: 45.9, notes: "9 AM / 11 AM / 1 PM / 3 PM · No swimming on shared" },
  { id: "r27-cb-sh-sunset", name: "Clear Boat: Sunset Tour (Shared)", category: "Clear Boat", duration: "2 hrs", paxRule: "Min 6 / Max 10", rack: 50.0, net: 42.5, notes: "5 PM / 5:30 PM · Sloths + Sunset & Music" },
  { id: "r27-cb-sh-bio", name: "Clear Boat: Bioluminescence (Shared)", category: "Clear Boat", duration: "2 hrs", paxRule: "Min 6 / Max 10", rack: 64.0, net: 54.4, notes: "Check Bio Calendar · New Moon / Low Light" },
  { id: "r27-cb-pr-coral", name: "Clear Boat: Coral Town Cruise (Private)", category: "Clear Boat", duration: "2 hrs", paxRule: "Up to 8 pax", rack: 590.0, net: 502.0, extraPax: 80, notes: "Flexible start · Swimming allowed (Day Private only)" },
  { id: "r27-cb-pr-sunset", name: "Clear Boat: Sunset Tour (Private)", category: "Clear Boat", duration: "2 hrs", paxRule: "Up to 8 pax", rack: 535.0, net: 455.0, extraPax: 80, notes: "5 PM / 5:30 PM · Sloth sighting & music" },
  { id: "r27-cb-pr-bio", name: "Clear Boat: Bioluminescence (Private)", category: "Clear Boat", duration: "2 hrs", paxRule: "Up to 8 pax", rack: 642.0, net: 546.0, extraPax: 80, notes: "Check Bio Calendar · Night lagoon tour" },

  // Sportfishing (Page 11)
  { id: "r27-pantera-4", name: "Pantera 27ft Panga (4 hrs)", category: "Sportfishing", duration: "4 hrs", paxRule: "Up to 4 pax", rack: 710.7, net: 604.1, notes: "140 hp Suzuki · Jungle rivers & estuaries" },
  { id: "r27-pantera-5", name: "Pantera 27ft Panga (5h Strike Mission)", category: "Sportfishing", duration: "5 hrs", paxRule: "Up to 4 pax", rack: 814.2, net: 692.07, notes: "Recommended balance of travel & fishing" },
  { id: "r27-pantera-8", name: "Pantera 27ft Panga (8 hrs Full Day)", category: "Sportfishing", duration: "8 hrs", paxRule: "Up to 4 pax", rack: 1124.7, net: 956.0, notes: "Full day estuary & nearshore fishing" },
  { id: "r27-grizzly-4", name: "Grizzly 35ft Sportfish (4 hrs)", category: "Sportfishing", duration: "4 hrs", paxRule: "Up to 4 pax (Max 8)", rack: 1618.0, net: 1375.3, extraPax: 50, notes: "Twin 350 hp · Fuel included · Extra pax $50" },
  { id: "r27-grizzly-6", name: "Grizzly 35ft Sportfish (6 hrs)", category: "Sportfishing", duration: "6 hrs", paxRule: "Up to 4 pax (Max 8)", rack: 1960.0, net: 1666.0, extraPax: 50, notes: "Tuna tower, outriggers, full cabin" },
  { id: "r27-grizzly-8", name: "Grizzly 35ft Sportfish (8 hrs Full Day)", category: "Sportfishing", duration: "8 hrs", paxRule: "Up to 4 pax (Max 8)", rack: 2370.5, net: 2014.93, extraPax: 50, notes: "Best offshore season: Feb–May & Sep–Oct" },

  // VIP & Transfers (Page 12)
  { id: "r27-tr-almirante", name: "Boat Transfer: Isla Colón – Almirante", category: "VIP & Transfers", duration: "Transfer", paxRule: "Min 2 pax", rack: 74.75, net: 74.75, notes: "Per person · Zones near Isla Colón & Almirante" },
  { id: "r27-tr-town", name: "Ground Taxi: Near Bocas Town", category: "VIP & Transfers", duration: "One way", paxRule: "Max 5 pax", rack: 25.0, net: 25.0, notes: "Private taxi near Bocas center" },
  { id: "r27-tr-bluff", name: "Ground Taxi: Bluff / Drago / Remote", category: "VIP & Transfers", duration: "One way", paxRule: "Max 5 pax", rack: 60.0, net: 60.0, notes: "Range $45 – $60 depending on zone" },
  { id: "r27-add-guide-fd", name: "Private Bilingual Guide (Full Day)", category: "VIP & Transfers", duration: "Full Day", paxRule: "Add-on", rack: 160.0, net: 160.0, notes: "Half day option: $100" },
  { id: "r27-add-kayak", name: "Kayak & SUP Add-on", category: "VIP & Transfers", duration: "During tour", paxRule: "Per person", rack: 25.0, net: 25.0, notes: "Add transparent kayak or SUP during tour" },
  { id: "r27-vip-chef", name: "Pangea VIP: Private Chef", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "VIP Add-on", rack: 700.0, net: 700.0, notes: "Range $300 – $700 personalized menu" },
  { id: "r27-vip-photo", name: "Pangea VIP: Photographer / Videographer", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "VIP Add-on", rack: 500.0, net: 500.0, notes: "Range $200 – $500 pro content" },
  { id: "r27-vip-butler", name: "Pangea VIP: Butler / Concierge", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "VIP Add-on", rack: 400.0, net: 400.0, notes: "Range $150 – $400 onboard assistance" },
  { id: "r27-vip-bartender", name: "Pangea VIP: Mixology Bartender", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "VIP Add-on", rack: 220.0, net: 220.0, notes: "Range $140 – $220 onboard mixology" },
  { id: "r27-vip-paramedic", name: "Pangea VIP: Dedicated Paramedic", category: "VIP & Transfers", duration: "4–6 hrs", paxRule: "VIP Add-on", rack: 170.0, net: 170.0, notes: "4–6 hrs medical safety coverage" },
  { id: "r27-vip-nanny", name: "Pangea VIP: Certified Nanny", category: "VIP & Transfers", duration: "Tour", paxRule: "VIP Add-on", rack: 140.0, net: 140.0, notes: "Certified childcare onboard" },
  { id: "r27-vip-lifeguard", name: "Pangea VIP: Lifeguard / Aquatic Safety", category: "VIP & Transfers", duration: "4–6 hrs", paxRule: "VIP Add-on", rack: 120.0, net: 120.0, notes: "Recommended for kids or high-activity groups" },
];

export interface PricingProduct {
  id: string;
  name: string;
  rack: number;
  category: "Day Trip (FIT)" | "Clear Boat (FIT)" | "Private Charter" | "Private Clear Boat" | "Boat Rental" | "Fishing";
  details: string;
}

export interface GroupPricingItem {
  id: string;
  name: string;
  rack: number;
  groupRate: number;
  partnerNet: number;
}

export const PRICING_DATA: {
  shared: PricingProduct[];
  privates: PricingProduct[];
  rentals: PricingProduct[];
  fishing: PricingProduct[];
  groups: GroupPricingItem[];
} = {
  shared: [
    { id: "sh-explorer", name: "Bocas Explorer", rack: 203, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { id: "sh-beach", name: "Bocas Beach Day", rack: 254, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { id: "sh-snorkel", name: "Snorkel Bocas", rack: 171, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { id: "sh-redfrog", name: "Red Frog VIP", rack: 192, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { id: "sh-barcrawl", name: "Island Bar Crawl", rack: 64.2, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { id: "sh-cb-sunset", name: "Clear Boat: Sunset/Town", rack: 54, category: "Clear Boat (FIT)", details: "Min 6 Pax to Open" },
    { id: "sh-cb-bio", name: "Clear Boat: Bio", rack: 64.2, category: "Clear Boat (FIT)", details: "Min 6 Pax to Open" },
  ],
  privates: [
    { id: "pr-explorer", name: "Bocas Explorer (Private)", rack: 1605, category: "Private Charter", details: "Base 6 Pax" },
    { id: "pr-beach", name: "Bocas Beach Day (Private)", rack: 1819, category: "Private Charter", details: "Base 6 Pax" },
    { id: "pr-snorkel", name: "Snorkel Bocas (Private)", rack: 1552, category: "Private Charter", details: "Base 6 Pax" },
    { id: "pr-redfrog", name: "Red Frog VIP (Private)", rack: 1766, category: "Private Charter", details: "Base 6 Pax" },
    { id: "pr-barcrawl", name: "Island Bar Crawl (Private)", rack: 642, category: "Private Charter", details: "Base 5 Pax" },
    { id: "pr-cb-sunset", name: "Clear Boat: Sunset/Town (Private)", rack: 535, category: "Private Clear Boat", details: "Flat Rate" },
    { id: "pr-cb-bio", name: "Clear Boat: Bio (Private)", rack: 642, category: "Private Clear Boat", details: "Flat Rate" },
  ],
  rentals: [
    { id: "rn-clear", name: "Clear Boat 25ft", rack: 235, category: "Boat Rental", details: "Per Hour (Min 2h)" },
    { id: "rn-veronica", name: "La Veronica 32ft", rack: 235.4, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { id: "rn-sofia", name: "Sofia Anya 34ft", rack: 257, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { id: "rn-beatriz", name: "La Beatriz 39ft", rack: 342, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { id: "rn-nana", name: "Nana del Mar 46ft", rack: 470, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { id: "rn-emilia", name: "Emilia del Mar 46ft", rack: 470, category: "Boat Rental", details: "Per Hour (Min 4h)" },
  ],
  fishing: [
    { id: "fi-in-half", name: "Inshore Half Day (4hrs)", rack: 1712, category: "Fishing", details: "Max 6 Pax" },
    { id: "fi-in-full", name: "Inshore Full Day (8hrs)", rack: 2461, category: "Fishing", details: "Max 6 Pax" },
    { id: "fi-off-half", name: "Offshore Half Day (4hrs)", rack: 1926, category: "Fishing", details: "Max 6 Pax" },
    { id: "fi-off-full", name: "Offshore Full Day (8hrs)", rack: 2782, category: "Fishing", details: "Max 6 Pax" },
  ],
  groups: [
    { id: "gr-explorer", name: "Bocas Explorer", rack: 203, groupRate: 182, partnerNet: 162 },
    { id: "gr-beach", name: "Bocas Beach Day", rack: 254, groupRate: 228, partnerNet: 203 },
    { id: "gr-snorkel", name: "Snorkel Bocas", rack: 171, groupRate: 154, partnerNet: 137 },
    { id: "gr-redfrog", name: "Red Frog VIP", rack: 192, groupRate: 173, partnerNet: 154 },
    { id: "gr-barcrawl", name: "Island Bar Crawl", rack: 64.2, groupRate: 58, partnerNet: 51 },
    { id: "gr-cb-sunset", name: "Clear Boat: Sunset/Town", rack: 54, groupRate: 49, partnerNet: 42 },
    { id: "gr-cb-bio", name: "Clear Boat: Bio", rack: 64.2, groupRate: 58, partnerNet: 51 },
  ],
};

export const EOD_PROTOCOL_ITEMS = [
  { id: "eod-report", label: "Send 'Upcoming Reservations Report' for tomorrow" },
  { id: "eod-snacks", label: "If tours are confirmed: Order Snacks (Pati, Pinetart, Plantintart & Fresh Fruit)" },
  { id: "eod-payment", label: "Send pending Payment Links (48h pre-paid rule) & confirm proof at hello@pangeabocas.com" },
  { id: "eod-waivers", label: "Verify all online Waivers (plus special age waivers if outside recommended range)" },
  { id: "eod-zarpe", label: "Request 'Zarpe' manifest info (Full Names, Ages, ID/Passport, Nationality)" },
];

export const WEEKLY_AUDIT_ITEMS = [
  { id: "wk-report", label: "Monday: Send full weekly operations report" },
  { id: "wk-audit", label: "Monday: Audit all upcoming customers for missing payments or waivers" },
  { id: "wk-log", label: "Monthly Sales Log: Verify Order #, Client Name, Amount ($), and Source for every booking" },
];

export const SALES_SOURCES = ["WhatsApp", "Website", "Email", "Ads", "Front Desk"] as const;
export type SalesSource = (typeof SALES_SOURCES)[number];
