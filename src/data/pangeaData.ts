export const INCLUSIONS_TEXT =
  "Local Beers (Panama & Cristal), Assorted Drinks (Coca-Cola, Coke Zero, Ginger Ale, Tonic Water, Sparkling/Still Water), Fresh Fruits, and Caribbean Snacks (Pati, Pinetart, Plantintart).";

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
    title: "Understanding Base Rates",
    summary: "Rack Rate - Net Rate = Commission",
    content:
      "RACK RATE: The public base price for the boat/package. Never sell below this to a direct client. NET RATE: The base price Pangea MUST receive. COMMISSION: The fee paid to the seller (Agency/Hotel). Formula: Rack Rate - Net Rate = Commission.",
  },
  {
    id: "private-charters",
    title: "Base Charter Structure",
    summary: "Private base capacity + extra guest surcharge",
    content:
      "All manual tours and boat rentals operate on a flat BASE RATE covering the included guest tier (up to 4, 6, 8, or 10 passengers depending on vessel and experience). Additional passengers above the base count incur the published Extra Pax Rate.",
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

We are thrilled to confirm your private adventure! 🚤

📅 *Date:* [Date]
⏰ *Meeting Time:* [Time]
📍 *Location:* Pangea Front Desk, Isla Colón (or Hotel Dock)
🗺️ *Find us:* [Insert Google Maps Link]

🎒 *Tour:* [Tour Name]

⚓ *Pick-up Policy:*
• Complimentary hotel dock pick-up is INCLUDED for private tours. Please confirm your dock location.

✅ *INCLUDED:* ${INCLUSIONS_TEXT}

Please be ready 15 minutes early for check-in. Don't forget your sunscreen! ☀️`,
    },
    {
      id: "wa-waiver",
      title: "4. Waiver & Manifest (Mandatory)",
      context: "REQUIRED for Day Trips, Half Days, Rentals & Fishing. Send after confirmation.",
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
      context: "Reply to 'How much is a tour or boat charter?'",
      text: `Hola! Thanks for reaching out to Pangea. 🌴

For [Tour Name], our private base rate is $[Rack Rate] (covers up to the base guest tier).

This is a premium experience that includes:
✅ ${INCLUSIONS_TEXT}
✅ Snorkel gear & safety equipment
✅ Certified Captain & Crew

Would you like to reserve your preferred date and start time? 🚤`,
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
Pick-up: Complimentary dock pick-up included (or Pangea Front Desk, Isla Colón)
Google Maps: [Insert Google Maps Link]

INCLUDED IN YOUR EXPERIENCE
----------------------------------------
• ${INCLUSIONS_TEXT}
• Certified Captain & Crew
• Snorkel Gear & Safety Equipment
• Bathroom, Sound System, Freshwater Supply & Internet on board

WHAT TO BRING
----------------------------------------
• Swimwear & Change of clothes
• Reef-safe Sunscreen, Hat, Repellent
• Towels, Shoes & Camera
• Cash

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

To comply with Panamanian Port Authority regulations for Day Trips, Half Days, Boat Rentals, and Fishing Trips, we require the following information for **EVERY** passenger on board prior to departure:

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

Thank you for your interest in exploring Bocas del Toro with Pangea! Based on your request, here is our custom private proposal:

EXPERIENCE PROPOSAL
----------------------------------------
Tour / Boat: [Tour Name]
Base Rate: $[Rack Rate] (covers base guest capacity)
*Additional guests above base tier: Extra pax rate applies

Benefits: Flexible schedule, private boat, personalized music & route, certified crew, bathroom on board, freshwater supply, and internet.
Includes: ${INCLUSIONS_TEXT}

Let me know if you would like to confirm and I will send the secure payment link!

Best,

Reservations Team
Pangea Bocas`,
    },
  ],
};

export interface SalesPitch {
  id: string;
  title: string;
  category:
    | "Half Day (Rewind Bocas)"
    | "Full Day & Expedition"
    | "Specials & Romantic"
    | "Trails & Culture"
    | "Clear Boat & River"
    | "Sportfishing"
    | "Yacht & Cruise Support";
  stops: string;
  schedule: string;
  hook: string;
  narrative: string;
  ecoHistory: string;
  wildlife: string;
  highlights?: string[];
}

export const SALES_PITCHES: SalesPitch[] = [
  // FIRST PIC: REWIND BOCAS (HALF DAYS)
  {
    id: "rewind-bocas-overview",
    title: "Rewind Bocas — Half-Day Collection",
    category: "Half Day (Rewind Bocas)",
    stops: "4 Half-Day Routes: Zapatilla · Bocas Explorer · Bocas Seafari · Basti Town",
    schedule: "9:00 AM – 2:00 PM · 5 Hours · Base Rate $1,300 (Up to 6 pax)",
    hook: "Fast & convenient half-day trips without rushing through a fixed schedule.",
    narrative:
      "A selection of half-day experiences showcasing different sides of the archipelago — calm snorkeling areas, wildlife zones, scenic island routes, and laid-back beaches. Operated by experienced local crew focusing on comfort, flexibility, and giving guests time to enjoy each stop naturally. Choose: (1) Zapatilla Tour: Hollywood Starfish + Crawl Cay; (2) Bocas Explorer: Starfish Beach + Bird Island; (3) Bocas Seafari: Sloths + Snorkeling + Red Frog; (4) Basti Town Tour: Old Bank + Hospital Point + Red Frog.",
    ecoHistory:
      "Designed for travelers who want an easygoing way to experience the region in a few hours while seeing far more than a typical quick excursion.",
    wildlife: "Red Cushion Starfish, Red-billed Tropicbirds, Three-toed Sloths, Reef Fish, Red Poison-Dart Frogs.",
  },
  {
    id: "basti-town-tour",
    title: "Basti Town Tour (Rewind Bocas)",
    category: "Half Day (Rewind Bocas)",
    stops: "Old Bank + Snorkel Hospital Point + Red Frog Beach",
    schedule: "9:00 AM – 2:00 PM · 5 Hours · Base Rate $1,300 (Up to 6 pax)",
    hook: "Caribbean Afro-Antillean culture, calypso rhythms, coral reefs, and Bastimentos beaches.",
    narrative:
      "A Caribbean cultural experience that takes you to Old Bank, one of the most picturesque towns in Bocas del Toro. Meet the locals and hear traditional calypso music, snorkel vibrant reefs at Hospital Point, and finish at Red Frog for beach time — an amazing way to explore Bastimentos.",
    ecoHistory:
      "Old Bank preserves authentic wooden Afro-Caribbean stilt architecture and calypso heritage, while Hospital Point protects lush coral walls beneath the historic 1900s United Fruit Company ruins.",
    wildlife: "Strawberry Poison-Dart Frogs, Reef Fish, Coral Formations, Tropical Seabirds.",
  },
  {
    id: "bocas-explorer",
    title: "Bocas Explorer (Full Day & VIP)",
    category: "Full Day & Expedition",
    stops: "Playa Estrella, Isla Pájaro, La Piscina, Hospital Point",
    schedule: "9:00 AM · 8 Hours ($1,605) or VIP 6 Hours w/ Beach BBQ ($1,800)",
    hook: "A journey through time and tides — the greatest hits of the archipelago.",
    narrative:
      "We take guests from the northernmost cliffs of Bird Island down to the calm bays of Starfish Beach and the underwater reefs of Hospital Point. Upgrade to Bocas Explorer VIP (6 hrs, $1,800 base) for a Private Beach BBQ and curated beach activities.",
    ecoHistory:
      "Hospital Point takes its name from the historic United Fruit Company hospital (1900s). Bird Island is Panama's premier nesting sanctuary for the Red-billed Tropicbird.",
    wildlife: "Starfish (Oreaster reticulatus), Red-billed Tropicbirds, Frigatebirds, Reef Fish.",
  },
  {
    id: "snorkel-bocas",
    title: "Snorkel Bocas & Bocas Seafari (Full Day)",
    category: "Full Day & Expedition",
    stops: "Snorkel: Zapatilla, Dolphins, Cayo Coral, Hospital Pt · Seafari: Sloths, Dolphins & Red Frog",
    schedule: "9:00 AM · 8 Hours · Snorkel $1,552 / Seafari $1,766 (Add-on Zipline available)",
    hook: "Immerse yourself in the underwater rainforest or jungle canopy.",
    narrative:
      "Snorkel Bocas prioritizes reef clarity at Cayo Coral and Hospital Point alongside Zapatilla. Bocas Seafari transitions from wild dolphins in Dolphin Bay to sloths and Red Frog Beach — with an optional Red Frog Zipline add-on.",
    ecoHistory:
      "Cayo Coral acts as a vital marine nursery; we practice 'Look but Don't Touch' for corals and strict 'No Chase' neutral-engine rules around Dolphin Bay.",
    wildlife: "Bottlenose Dolphins, Parrotfish, Lobsters, Spotted Eagle Rays, Nurse Sharks, Three-toed Sloths.",
  },
  {
    id: "escudo-veraguas",
    title: "Escudo de Veraguas Expedition",
    category: "Full Day & Expedition",
    stops: "Remote Caribbean Island · Transparent Mangroves & Primary Forest",
    schedule: "8:00 AM · 8 Hours · Base Rate $3,250 (Up to 6 pax · Strictly 10% Commission)",
    hook: "A biological time capsule 9,000 years in the making.",
    narrative:
      "Panama's crown jewel expedition to an isolated island formed by rising sea levels 9,000 years ago. Private base rate covers up to 6 pax ($3,250 Rack / $2,925 Net; Extra pax $220). Note: Escudo strictly pays 10% partner commission.",
    ecoHistory:
      "Home to the critically endangered Pygmy Sloth found nowhere else on Earth and crystal-clear mangrove lagoons bordering Ngäbe-Buglé waters.",
    wildlife: "Pygmy Sloth (Bradypus pygmaeus), Golden-collared Manakin, Snowy Egret.",
  },
  // PIC 2: THE ISLAND BAR CRAWL
  {
    id: "island-bar-crawl",
    title: "The Island Bar Crawl (The Bocas Style)",
    category: "Specials & Romantic",
    stops: "3 Islands & 4 Bars · Bastimentos, Isla Colón, Solarte, Carenero & Boya de Vida",
    schedule: "4:00 PM / 4 Hours · Base Rate $1,200 (Up to 6 pax · Adults 18+)",
    hook: "The Bocas style: 3 islands, 4 over-the-water bars, welcome shots & Drunken Pineapple.",
    narrative:
      "Hop on a private boat with local guides to hit the best over-the-water bars across Bastimentos, Isla Colón, Solarte, Carenero, and the famous Boya de Vida. Perfect for birthdays, bachelorette parties, or friends. Covers all boat transport, a welcome shot, and our signature Drunken Pineapple, plus cold drinks, music, and dancing. Special drinks available at extra cost.",
    ecoHistory:
      "Built on stilts over calm Caribbean waters using traditional island architecture.",
    wildlife: "Spotted Eagle Rays gliding below over-the-water decks at sunset.",
  },
  // PIC 3: BOCAS BIRTHDAY
  {
    id: "bocas-birthday",
    title: "Bocas Birthday (Private Celebration)",
    category: "Specials & Romantic",
    stops: "Fully Customizable Island-Hopping Route",
    schedule: "Flexible Start · 4 Hours · Base Rate $1,450 (Up to 8 pax · Min 72h Notice)",
    hook: "Custom playlist, champagne, birthday cake, and total control of your route.",
    narrative:
      "Celebrate on a private, fully customizable 4-hour boat trip in Bocas del Toro. Guests plug in their playlist and collaborate with our local captains on the route — whether a lively floating party or a relaxed afternoon anchored at a hidden beach. Includes a bottle of champagne, custom birthday cake, iced drinks, and fresh tropical fruit. IMPORTANT: Requires minimum 72 hours advance notice.",
    ecoHistory:
      "Customizable route across calm archipelago anchorages tailored to the group's celebration style.",
    wildlife: "Dolphins, Starfish, and vibrant reef fish along chosen stops.",
  },
  // PIC 4: CRUISE IN LOVE
  {
    id: "cruise-in-love",
    title: "Cruise in Love — Romantic Series",
    category: "Specials & Romantic",
    stops: "Private Beach Setup · OM Café · La Coralina · Dolphin Bay · Clear Boat",
    schedule: "2 to 4 Hours · Standard $1,300 · Emerald $1,500 · Gold $1,600 · Sunset $1,200 · Clearly in Love $420",
    hook: "Designed for marriage proposals, anniversaries, honeymoons, and unforgettable moments.",
    narrative:
      "Five curated romantic experiences: Standard Cruise (4h Boat + Beach Setup + Standard Picnic, $1,300); Emerald Cruise (4h + Beach Setup + 3-Course Dinner at OM Café, $1,500); Gold Cruise (4h + Beach Setup + 3-Course Dinner at La Coralina, $1,600); Sunset in Love (3h Dolphins + Sunset + Snorkel, $1,200); Clearly in Love (2h Clear Boat + Picnic Basket, $420). Picnic basket includes 2 cold cuts, 2 cheeses, tropical fruits, local Bocas chocolates, cold water/sodas, and sparkling wine or champagne. Special add-ons available upon request.",
    ecoHistory:
      "Private beaches and golden-hour Caribbean horizons curated for seamless milestone celebrations.",
    wildlife: "Bottlenose Dolphins on Sunset in Love and nocturnal reef life under Clearly in Love.",
  },
  // PIC 5: MONKEY ADVENTURE
  {
    id: "monkey-adventure",
    title: "Monkey Adventure (Urraca + Zapatilla + Crawl Cay)",
    category: "Trails & Culture",
    stops: "Urraca Monkey Rescue Center (Popa) + Cayos Zapatilla + Crawl Cay Snorkel",
    schedule: "9:30 AM · 6 Hours · Base Rate $1,250 (Up to 6 pax)",
    hook: "Over-water primate sanctuary, uninhabited marine park beaches, and tidal reef snorkeling.",
    narrative:
      "Begins southeast in mangrove systems near Popa Island with a guided visit to Urraca Monkey Rescue Center — an off-grid sanctuary built over the water on wooden platforms with custom transit tunnels allowing monkeys to forage naturally on an adjacent forested island. Continues east to Cayos Zapatilla in Bastimentos National Marine Park for ground exploration and swimming, then returns through the narrow Crawl Cay channel (5–15 ft depth) for final snorkeling.",
    ecoHistory:
      "Guest visits directly fund primate food, veterinary care, and enrichment while reinforcing that wild monkeys belong in nature, never as pets. Crawl Cay's tidal bottleneck supports dense hard corals, barrel sponges, and sea fans.",
    wildlife: "Capuchins, Mantled Howlers, Geoffroy's Tamarins, Squirrel Monkeys, Parrotfish, Wrasse, Nurse Sharks.",
  },
  // PIC 6 & 7: BOCAS TRAILS & THE DARK LANDS
  {
    id: "bocas-trails-darklands",
    title: "Bocas Trails & The Dark Lands (Montezuma + Wonderland)",
    category: "Trails & Culture",
    stops: "Tierra Oscura · Finca Montezuma Cacao (2.5h) & Wonderland Trails (2h)",
    schedule: "7:30 AM · 1 Tour + Lunch (5 hrs, $1,320) or 2 Tours + Lunch (8 hrs, $1,750) · Local Lunch Included",
    hook: "Hike and learn inside Bocas del Toro's untouched tropical rainforest.",
    narrative:
      "Takes guests off the boat into dense coastal rainforests (sun or rain). Choose 1 Tour + Lunch (7:30 AM–1 PM, 5 hrs, $1,320) or 2 Tours + Lunch (7:30 AM, 8 hrs, $1,750): (1) Montezuma Chocolate (2.5 hrs): 'Tree-to-Truffle' workshop in 60+ year wild cacao groves — taste fresh cacao pulp, witness cauliflory flowers pollinated by Chocolate Midges, and spot wild Vanilla vines. (2) Wonderland Trails (2 hrs): Guided trek through a private reserve in Tierra Oscura.",
    ecoHistory:
      "Features extraordinary rainforest ecology: 'Walking Palms' shifting toward sunlight, red 'Hot Lips' flowers, and the symbiotic defense between Cecropia trees and Azteca ants.",
    wildlife: "Strawberry Poison-Dart Frog morphs, Three-Toed Sloths, Montezuma Oropendolas, Mantled Howler Monkeys, Keel-Billed Toucans.",
  },
  // PIC 8 & 9: NGÄBE-BUGLÉ TOUR (OREBA)
  {
    id: "ngabe-bugle-oreba",
    title: "Ngäbe-Buglé Tour — Oreba Cooperative",
    category: "Trails & Culture",
    stops: "Bocas → Almirante Boat Transfer → Río Oeste → Oreba Indigenous Community",
    schedule: "9:00 AM · 6 Hours · Tour + Traditional Lunch · Base Rate $1,200 (Up to 6 pax)",
    hook: "Cultural immersion with ancestral cacao, medicinal plants, dance, and waterfall.",
    narrative:
      "Begins with a private boat transfer across the bay to Almirante, then private land transport into the hills of Río Oeste to Oreba. Led by local naturalists and cacao farmers through organic shade-grown cacao groves, guests learn growing, harvesting, fermenting, and roasting ('black gold'), native medicinal plants, and Ngäbere oral traditions. Culminates in a hands-on chocolate-making demonstration by Ngäbe women and a traditional farm-to-table lunch.",
    ecoHistory:
      "100% of proceeds from Oreba — a self-managed indigenous cooperative — go directly back into the village to fund education, healthcare, clean water initiatives, and sustainable farming, supporting Blue Economies and indigenous sovereignty.",
    wildlife: "Sloths, Poison-Dart Frogs, Toucans, and rainforest birdlife.",
  },
  // PIC 10 & 11: RED FROG NATURE
  {
    id: "red-frog-nature",
    title: "Red Frog Nature (Zipline + La Tierra del Encanto)",
    category: "Trails & Culture",
    stops: "Red Frog Zipline Canopy (~1h) + Coral Snorkel + La Tierra del Encanto Trails & Waterfall (~2.5–3h)",
    schedule: "9:00 AM · 6 Hours · Tour + Fresh Local Lunch · Base Rate $1,200 (Up to 6 pax)",
    hook: "Canopy ziplines, vibrant coral reefs, 35-acre private preserve, and Bocas' coldest waterfall.",
    narrative:
      "Private boat departure kicking off with Red Frog Zipline Canopy (~1 hour: 7 ziplines, 13 tree platforms, and a suspension bridge with certified guides, helmets, and harnesses; age & weight limits apply). Continues to a prime coral reef snorkel, then lands at La Tierra del Encanto's 35-acre private nature preserve for two easy trails (~2.5–3 hrs): 'Walk with Giants' (river trail under centuries-old rainforest trees and old-growth cacao) and 'Waterfall Hike' (rope bridge to a hidden cascade and freshwater swim), wrapping up with a fresh local lunch on the property.",
    ecoHistory:
      "Showcases the full biodiversity of Bastimentos National Marine Park from canopy treetops to coral reefs and primary freshwater watersheds.",
    wildlife: "Red Poison-Dart Frogs (Oophaga pumilio), Three-Toed Sloths, White-faced Capuchin Monkeys, Toucans, Parrots.",
  },
  // PIC 12: RIVER SAFARI (CLEAR BOATS)
  {
    id: "river-safari-clear-boat",
    title: "River Safari (Clear Boats · Birding, Manatees & Turtles)",
    category: "Clear Boat & River",
    stops: "Protected Bocas Wetlands & Isolated Freshwater River Channels",
    schedule: "7:00 AM · 3 to 4 Hours · Done Entirely on Clear Boats · Base Rate $1,200",
    hook: "700+ regional bird species, endangered West Indian manatees, and freshwater turtles.",
    narrative:
      "Operated entirely on our Clear Boats for a calm 3-to-4-hour morning journey down into the wilder, quieter river side of Bocas del Toro. Over 700 bird species are recorded in the region (130+ within these protected wetlands alone), alongside endangered West Indian manatees, freshwater turtles, and sloths. Drinks, fresh fruit, and snacks are provided on board.",
    ecoHistory:
      "Peak bird migration seasons run September–November and March–May, bringing massive waves of songbirds and raptors into this protected freshwater sanctuary.",
    wildlife: "Endangered West Indian Manatees, Freshwater Turtles, Three-Toed Sloths, Raptors & Migratory Songbirds.",
  },
  {
    id: "clear-boat-coastal",
    title: "Clear Boat: Coral Town, Sunset & Bioluminescence",
    category: "Clear Boat & River",
    stops: "360° Isla Colón Coastline & Mangrove Bio Lagoons",
    schedule: "2 Hours · Private Base: Coral Town $590 · Sunset $535 · Bioluminescence $642 (Up to 8 pax)",
    hook: "100% transparent hull viewing — dry reef cruising by day, glowing stardust at night.",
    narrative:
      "Private 2-hour Clear Boat charters up to 8 pax: Coral Town Cruise ($590), Sunset Sloth & Music Tour ($535), and Night Bioluminescence Tour ($642 — always verify New Moon / Low-Light windows on Bio Calendar). Operational rule: ONLY Day Private Clear Boat tours can enter the water.",
    ecoHistory:
      "Bioluminescence is emitted by microscopic dinoflagellates in protected mangrove lagoons; coastal cruises highlight turtle grass beds and shallow coral heads.",
    wildlife: "Dinoflagellate Bioluminescence, Starfish, Sloths, Snapper, Needlefish.",
  },
  // SPORTFISHING
  {
    id: "fishing-pantera-grizzly",
    title: "Sportfishing: Pantera & Grizzly",
    category: "Sportfishing",
    stops: "Estuaries & Rivers (Pantera 27ft) · Offshore Reefs (Grizzly 35ft)",
    schedule: "4 to 8 Hours · Pantera $710.70–$1,124.70 (4 pax) · Grizzly $1,618–$2,370.50 (Base 4, Max 8)",
    hook: "Agile jungle rivers or twin-350hp offshore pursuit.",
    narrative:
      "Pantera 27ft (up to 4 pax) features a 10-inch shallow draft for jungle rivers and estuaries — recommend the 5-hour Strike Mission ($814.20). Grizzly 35ft Express Sportfish (twin 350 hp, Boston Whaler hull, tuna tower, full cabin & bathroom; base 4 pax, extra pax $50) tackles serious offshore action with fuel included.",
    ecoHistory:
      "Best offshore conditions run Feb–May and Sep–Oct (calmest seas); heavy swells occur Dec–Jan. Mixed groups can combine fishing with secret snorkeling spots or waterfalls.",
    wildlife: "Snook, Snapper, Yellowfin Tuna, Wahoo, Dorado (Mahi Mahi).",
  },
  // PIC 13: YACHT & CRUISE SUPPORT SERVICES
  {
    id: "yacht-cruise-support",
    title: "Yacht & Cruise Support Services",
    category: "Yacht & Cruise Support",
    stops: "Agency Clearance · Port Authorizations · VIP Passenger Logistics",
    schedule: "Custom Schedule · Dedicated Operations & Marine Support",
    hook: "The key to a worry-free haven — permits, navigation, and precision passenger flow.",
    narrative:
      "Comprehensive maritime agency and concierge logistics for visiting yachts and cruises. Agency Services cover Custom Route Planning, Permits & Clearance (port authorizations and crew/guest immigration formalities), and Navigation Support. Precision Passenger Services handle Docking Coordination, Boarding Management, and Luggage Handling so guests step effortlessly into their vacation.",
    ecoHistory:
      "Ensures full Panamanian Port Authority compliance and seamless marine routing across the Bocas del Toro archipelago.",
    wildlife: "Supports multi-day private vessel itineraries across protected archipelago anchorages.",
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
    desc: "46 ft flagship with cushioned seating for up to 40 guests. Base rate covers up to 10 pax.",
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
    desc: "46 ft sister flagship configured for energetic groups and events. Base rate covers up to 10 pax.",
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
    capacity: "8 Pax (Private Base)",
    maxPax: 10,
    hourlyRate: 235.0,
    rate4h: 590.0,
    rate6h: 590.0,
    rate8h: 642.0,
    minHours: 2,
    basePax: 8,
    extraPaxPrice: 80,
    type: "2-Hr Coral, Sunset, Bio & 3–4h River Safari",
    capability: "Clear Hull",
    features: ["100% Transparent Hull", "Dry Underwater Viewing", "Night Bio & River Ready"],
    desc: "25 ft transparent hull. Only DAY Private Clear Boat tours can get into the water. Also powers the 7:00 AM River Safari.",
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
  zone:
    | "Remote Reserve"
    | "National Park"
    | "Calm Lagoon"
    | "Open Ocean"
    | "Jungle & Surf"
    | "Rainforest & Culture"
    | "Wetlands & Sanctuary";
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
    talkingPoint: "Escudo de Veraguas is a private expedition ($3,250 Base up to 6 pax) and pays 10% partner commission ONLY. Respect local communities and never touch wildlife.",
  },
  {
    id: "zapatilla",
    name: "Cayo Zapatilla (1 & 2) & Crawl Cay",
    tag: "National Marine Park",
    zone: "National Park",
    desc: "Two uninhabited islands surrounded by a coral reef ring inside Bastimentos National Marine Park, paired with Crawl Cay's tidal channel on half-day Rewind Bocas & Monkey Adventure routes.",
    highlights: ["No buildings/infrastructure", "Pure white sand", "Crawl Cay hard corals (5–15 ft)", "Turtle nesting sites"],
    fauna: [
      { name: "Hawksbill Turtle", detail: "Critically endangered. Zapatilla is a key nesting site (May–Nov)." },
      { name: "Parrotfish, Wrasse & Nurse Sharks", detail: "Seen along Crawl Cay's tidal bottleneck among heavy hard corals, barrel sponges, and sea fans." },
    ],
    flora: "Coconut palms, Sea Grapes (Coccoloba uvifera), and Almond trees offering natural shade.",
    talkingPoint: "Featured on Rewind Bocas Half-Day Zapatilla Tour (Hollywood Starfish + Crawl Cay) and Monkey Adventure.",
  },
  {
    id: "old-bank-bastimentos",
    name: "Old Bank (Bastimentos) & Hospital Point",
    tag: "Culture & Coral",
    zone: "Jungle & Surf",
    desc: "Old Bank is one of the most picturesque Afro-Caribbean towns in Bocas del Toro, featured on the Rewind Bocas Half-Day Basti Town Tour alongside Hospital Point reef snorkeling and Red Frog Beach.",
    highlights: ["Traditional calypso music", "Historic stilt town", "Hospital Point reef walls"],
    fauna: [
      { name: "Reef Fish & Moray Eels", detail: "Dense coral formations at Hospital Point beneath 1900s United Fruit Company ruins." },
      { name: "Strawberry Poison-Dart Frog", detail: "Found inland along Bastimentos jungle paths." },
    ],
    flora: "Coastal palms, tropical ornamentals, and vibrant hard/soft reef corals.",
    talkingPoint: "On Basti Town Tour (9 AM–2 PM), guests meet locals, hear calypso music, snorkel Hospital Point, and finish at Red Frog Beach.",
  },
  {
    id: "starfish-beach",
    name: "Starfish Beach (Playa Estrella)",
    tag: "Family Favorite",
    zone: "Calm Lagoon",
    desc: "A lagoon-like beach on the leeward side of Isla Colón. Famous for its calm, shallow waters and central to Rewind Bocas Half-Day Explorer & Zapatilla routes.",
    highlights: ["Hollywood Starfish shallows", "Local food shacks", "Calm swimming"],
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
    desc: "A dramatic rocky formation in the open ocean featured on Bocas Explorer (Full Day & Rewind Bocas Half Day). We circle the cliffs to observe nesting seabird colonies.",
    highlights: ["Natural rock archways", "Ocean swell", "Nesting seabirds"],
    fauna: [
      {
        name: "Red-billed Tropicbird (Phaethon aethereus)",
        detail: "The STAR. Panama's only nesting site for this species. Look for the long tail streamers.",
      },
      { name: "Brown Booby & Magnificent Frigatebird", detail: "Often seen diving for fish and riding coastal updrafts." },
    ],
    flora: "Hardy scrub vegetation clinging to cliffs, resistant to salt spray.",
    talkingPoint: "We never dock here; captains circle carefully so guests photograph the archways and nesting colonies safely.",
  },
  {
    id: "dolphin-bay",
    name: "Dolphin Bay (Bahía Delfines)",
    tag: "Lagoon Ecosystem",
    zone: "Calm Lagoon",
    desc: "A calm bay surrounded by mangroves, acting as a nursery for marine life and a year-round home for resident dolphins.",
    highlights: ["Calm waters", "Sunset in Love route", "Mangrove tunnels"],
    fauna: [
      { name: "Bottlenose Dolphin", detail: "A semi-resident pod. They do not migrate; they live here year-round." },
      { name: "Upside-down Jellyfish (Cassiopea)", detail: "Found on the muddy bottom, filtering water." },
    ],
    flora: "Red Mangroves (Rhizophora mangle) with prop roots that shelter juvenile fish.",
    talkingPoint: "Strict 'No Chase' policy: engines go in neutral and we let dolphins approach on their own terms.",
  },
  {
    id: "red-frog-encanto",
    name: "Red Frog Beach & La Tierra del Encanto",
    tag: "Canopy & Waterfall",
    zone: "Jungle & Surf",
    desc: "Bastimentos Island's premier jungle-meets-reef corridor: Red Frog Zipline Canopy (7 ziplines, 13 platforms, suspension bridge) and La Tierra del Encanto's 35-acre private preserve with Walk with Giants and Waterfall Hike.",
    highlights: ["7 Ziplines & 13 platforms", "35-acre private preserve", "Coldest freshwater cascade in Bocas"],
    fauna: [
      { name: "Strawberry Poison-Dart Frog (Oophaga pumilio)", detail: "Red morphs with black spots; toxicity comes from native jungle ants." },
      { name: "Three-Toed Sloth & White-Faced Capuchin", detail: "Spotted from both the canopy ziplines and river trails." },
    ],
    flora: "Old-growth cacao groves, centuries-old rainforest trees, Heliconias, and Ginger flowers.",
    talkingPoint: "Ziplining has age and weight limitations. La Tierra del Encanto's hidden waterfall pool is the coldest, most refreshing freshwater swim in Bocas.",
  },
  {
    id: "tierra-oscura-darklands",
    name: "Tierra Oscura — The Dark Lands",
    tag: "Cacao & Primary Jungle",
    zone: "Rainforest & Culture",
    desc: "Mainland/island lowland rainforest reserve hosting Finca Montezuma's 60+ year wild cacao agroforestry ('Tree-to-Truffle') and Wonderland Trails' immersive wildlife trek.",
    highlights: ["Montezuma Chocolate Workshop (2.5h)", "Wonderland Trails (2h)", "Cauliflory cacao botany"],
    fauna: [
      { name: "Montezuma Oropendola & Keel-Billed Toucan", detail: "Iconic canopy calls overhead during cacao tastings and hikes." },
      { name: "Chocolate Midge & Azteca Ants", detail: "Key pollinators of trunk-blooming cacao flowers and symbiotic defenders of Cecropia trees." },
    ],
    flora: "60+ year heritage cacao trees, wild Vanilla vines, Walking Palms, red Hot Lips flowers, and Cecropia trees.",
    talkingPoint: "Great rain-or-shine alternative! Guests can book 1 Tour + Lunch (5 hrs) or both Montezuma + Wonderland + Lunch (8 hrs).",
  },
  {
    id: "oreba-rio-oeste",
    name: "Oreba Cooperative (Río Oeste)",
    tag: "Indigenous Ngäbe Culture",
    zone: "Rainforest & Culture",
    desc: "Reached by private boat to Almirante and private land transport into Río Oeste. Oreba is a self-managed Ngäbe cooperative preserving Ngäbere language, cacao ('black gold'), and medicinal plants.",
    highlights: ["100% proceeds stay in village", "Ngäbe women's chocolate demo", "Traditional farm-to-table lunch"],
    fauna: [
      { name: "Three-Toed Sloths & Toucans", detail: "Frequently spotted along the organic shade-grown cacao trail." },
      { name: "Poison-Dart Frogs", detail: "Thriving in the pesticide-free hillside groves." },
    ],
    flora: "Organic shade-grown cacao ('black gold'), native food crops, and traditional medicinal rainforest plants.",
    talkingPoint: "Every booking directly funds Oreba's local education, healthcare, clean water, and indigenous sovereignty.",
  },
  {
    id: "urraca-monkey-island",
    name: "Urraca Monkey Island (Near Popa)",
    tag: "Primate Sanctuary",
    zone: "Wetlands & Sanctuary",
    desc: "Off-grid rescue sanctuary built directly over the mangrove waters near Popa Island, featuring custom-built transit tunnels so recovering primates forage naturally on an adjacent forested island.",
    highlights: ["Over-water wooden platforms", "Custom primate transit tunnels", "Conservation education"],
    fauna: [
      { name: "Capuchins, Howlers, Geoffroy's Tamarins & Squirrel Monkeys", detail: "Rescued primates rehabilitated in natural mangrove-island habitat." },
    ],
    flora: "Dense coastal mangrove systems sheltering Southeast Popa waters.",
    talkingPoint: "Guest visits fund food, veterinary care, and enclosure enrichment while promoting the vital rule: wild primates are never pets.",
  },
  {
    id: "river-wetlands",
    name: "Protected River Wetlands (River Safari)",
    tag: "Birding & Manatees",
    zone: "Wetlands & Sanctuary",
    desc: "Calm, isolated freshwater river channels navigated exclusively by our silent-viewing Clear Boats at 7:00 AM.",
    highlights: ["700+ regional bird species (130+ in wetlands)", "Peak migrations Sep–Nov & Mar–May", "Manatee sanctuary"],
    fauna: [
      { name: "West Indian Manatee", detail: "ENDANGERED. Protected freshwater sanctuary where manatees glide silently beneath Clear Boats." },
      { name: "Freshwater Turtles, Raptors & Songbirds", detail: "Year-round birding with massive migratory waves in spring and autumn." },
    ],
    flora: "Freshwater wetland palms, riverine mangroves, and overhanging sloth-habitat trees.",
    talkingPoint: "7:00 AM departure on Clear Boats only. Drinks, fresh fruit, and snacks are included onboard.",
  },
];

export type RateCategory2027 =
  | "Boat Rentals"
  | "Full Day & Expeditions"
  | "Half Day (Rewind Bocas)"
  | "Specials & Romantic"
  | "Bocas Trails & Culture"
  | "Clear Boat & River"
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
  // Boat Rentals (Base Charter Rates)
  { id: "r27-veronica-4", name: "La Veronica 32ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Base 6 pax", rack: 941.6, net: 800.36, extraPax: 120, notes: "Extra hr $235.40 · Max 10 pax" },
  { id: "r27-veronica-6", name: "La Veronica 32ft (6 hrs)", category: "Boat Rentals", duration: "6 hrs", paxRule: "Base 6 pax", rack: 1412.4, net: 1200.54, extraPax: 120, notes: "Extra hr $235.40 · Max 10 pax" },
  { id: "r27-veronica-8", name: "La Veronica 32ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Base 6 pax", rack: 1880.0, net: 1598.0, extraPax: 120, notes: "Extra hr $235.40 · Max 10 pax" },
  { id: "r27-sofia-4", name: "Sofia Anya 34ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Base 6 pax", rack: 1028.0, net: 873.8, extraPax: 120, notes: "Extra hr $257.00 · Max 12 pax" },
  { id: "r27-sofia-6", name: "Sofia Anya 34ft (6 hrs)", category: "Boat Rentals", duration: "6 hrs", paxRule: "Base 6 pax", rack: 1542.0, net: 1310.7, extraPax: 120, notes: "Extra hr $257.00 · Max 12 pax" },
  { id: "r27-sofia-8", name: "Sofia Anya 34ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Base 6 pax", rack: 2056.0, net: 1747.6, extraPax: 120, notes: "Extra hr $257.00 · Max 12 pax" },
  { id: "r27-beatriz-4", name: "La Beatriz 39ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Base 6 pax", rack: 1368.0, net: 1162.8, extraPax: 120, notes: "Extra hr $342.00 · Max 14 pax" },
  { id: "r27-beatriz-6", name: "La Beatriz 39ft (6 hrs)", category: "Boat Rentals", duration: "6 hrs", paxRule: "Base 6 pax", rack: 2052.0, net: 1744.2, extraPax: 120, notes: "Extra hr $342.00 · Max 14 pax" },
  { id: "r27-beatriz-8", name: "La Beatriz 39ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Base 6 pax", rack: 2736.0, net: 2325.6, extraPax: 120, notes: "Extra hr $342.00 · Max 14 pax" },
  { id: "r27-nana-4", name: "Nana del Mar 46ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Base 10 pax", rack: 1880.0, net: 1598.0, extraPax: 120, notes: "Comfy seats (Families) · Extra hr $470" },
  { id: "r27-nana-8", name: "Nana del Mar 46ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Base 10 pax", rack: 3760.0, net: 3196.0, extraPax: 120, notes: "Comfy seats (Families) · Max 40 pax" },
  { id: "r27-emilia-4", name: "Emilia del Mar 46ft (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Base 10 pax", rack: 1880.0, net: 1598.0, extraPax: 120, notes: "Plastic seats (Party/Groups) · Extra hr $470" },
  { id: "r27-emilia-8", name: "Emilia del Mar 46ft (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Base 10 pax", rack: 3760.0, net: 3196.0, extraPax: 120, notes: "Plastic seats (Party/Groups) · Max 40 pax" },
  { id: "r27-valentina-4", name: "Valentina Support Boat (4 hrs)", category: "Boat Rentals", duration: "4 hrs", paxRule: "Beach Setup", rack: 350.0, net: 297.5, notes: "Chairs, umbrellas, kayaks & SUPs · Extra hr $87.50" },
  { id: "r27-valentina-8", name: "Valentina Support Boat (8 hrs)", category: "Boat Rentals", duration: "8 hrs", paxRule: "Beach Setup", rack: 700.0, net: 595.0, notes: "Full day beach setup + water toys" },

  // Full Day & Expeditions (Base Rates Only)
  { id: "r27-escudo-priv", name: "Escudo de Veraguas", category: "Full Day & Expeditions", duration: "8 hrs", paxRule: "Base 6 pax", rack: 3250.0, net: 2925.0, extraPax: 220, notes: "8:00 AM · STRICTLY 10% Commission", commissionCap10: true },
  { id: "r27-snorkel-fd", name: "Snorkel Bocas (Full Day)", category: "Full Day & Expeditions", duration: "8 hrs", paxRule: "Base 6 pax", rack: 1552.0, net: 1319.2, extraPax: 120, notes: "Zapatilla, Dolphins, Cayo Coral, Hospital Pt · +Zipline $60 extra" },
  { id: "r27-explorer-fd", name: "Bocas Explorer (Full Day)", category: "Full Day & Expeditions", duration: "8 hrs", paxRule: "Base 6 pax", rack: 1605.0, net: 1364.25, extraPax: 120, notes: "Playa Estrella, Bird Island, La Piscina, Hospital Pt" },
  { id: "r27-explorer-vip", name: "Bocas Explorer VIP", category: "Full Day & Expeditions", duration: "6 hrs", paxRule: "Base 6 pax", rack: 1800.0, net: 1530.0, extraPax: 120, notes: "Estrella, Bird Island, Private Beach BBQ & Activities" },
  { id: "r27-seafari-fd", name: "Bocas Seafari (Full Day)", category: "Full Day & Expeditions", duration: "8 hrs", paxRule: "Base 6 pax", rack: 1766.0, net: 1501.1, extraPax: 120, notes: "Sloths, Dolphins & Red Frog Beach · +Zipline $60 extra" },

  // Half Day (Rewind Bocas — 9 AM - 2 PM)
  { id: "r27-hd-zapatilla", name: "Rewind Bocas: Zapatilla Tour", category: "Half Day (Rewind Bocas)", duration: "5 hrs", paxRule: "Base 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "9 AM–2 PM · Hollywood Starfish + Crawl Cay" },
  { id: "r27-hd-explorer", name: "Rewind Bocas: Bocas Explorer", category: "Half Day (Rewind Bocas)", duration: "5 hrs", paxRule: "Base 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "9 AM–2 PM · Starfish Beach + Bird Island" },
  { id: "r27-hd-basti", name: "Rewind Bocas: Basti Town Tour", category: "Half Day (Rewind Bocas)", duration: "5 hrs", paxRule: "Base 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "9 AM–2 PM · Old Bank + Snorkel Hospital Point + Red Frog" },
  { id: "r27-hd-seafari", name: "Rewind Bocas: Bocas Seafari", category: "Half Day (Rewind Bocas)", duration: "5 hrs", paxRule: "Base 6 pax", rack: 1300.0, net: 1105.0, extraPax: 120, notes: "9 AM–2 PM · Sloths + Snorkeling + Red Frog" },

  // Specials & Romantic
  { id: "r27-barcrawl", name: "The Island Bar Crawl", category: "Specials & Romantic", duration: "4 hrs", paxRule: "Base 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "4:00 PM · 3 Islands & 4 Bars + Welcome Shot + Drunken Pineapple" },
  { id: "r27-birthday", name: "Bocas Birthday Boat Tour", category: "Specials & Romantic", duration: "4 hrs", paxRule: "Base 8 pax", rack: 1450.0, net: 1232.5, extraPax: 120, notes: "Flexible · Cake + Champagne · Min 72h Notice Required" },
  { id: "r27-rom-std", name: "Cruise in Love: Standard Cruise", category: "Specials & Romantic", duration: "4 hrs", paxRule: "Base Private", rack: 1300.0, net: 1105.0, notes: "Beach Setup + Picnic Estándar (cold cuts, cheeses, chocolates, champagne)" },
  { id: "r27-rom-emerald", name: "Cruise in Love: Emerald Cruise", category: "Specials & Romantic", duration: "4 hrs", paxRule: "Base Private", rack: 1500.0, net: 1275.0, notes: "Beach Setup + 3-Course Dinner at OM Café" },
  { id: "r27-rom-gold", name: "Cruise in Love: Gold Cruise", category: "Specials & Romantic", duration: "4 hrs", paxRule: "Base Private", rack: 1600.0, net: 1360.0, notes: "Beach Setup + 3-Course Dinner at La Coralina" },
  { id: "r27-rom-sunset", name: "Cruise in Love: Sunset in Love", category: "Specials & Romantic", duration: "3 hrs", paxRule: "Base Private", rack: 1200.0, net: 1020.0, notes: "Dolphins + Sunset Tour + Snorkel" },
  { id: "r27-rom-clear", name: "Cruise in Love: Clearly in Love", category: "Specials & Romantic", duration: "2 hrs", paxRule: "Base Private", rack: 420.0, net: 357.0, notes: "Clear Boat Tour + Standard Picnic Basket" },

  // Bocas Trails & Culture
  { id: "r27-trails-fd", name: "The Dark Lands: 2 Tours + Lunch (Full Day)", category: "Bocas Trails & Culture", duration: "8 hrs", paxRule: "Base 6 pax", rack: 1750.0, net: 1487.5, extraPax: 140, notes: "7:30 AM · Wonderland Trails + Local Lunch + Montezuma Chocolate" },
  { id: "r27-trails-choc", name: "The Dark Lands: Montezuma Chocolate", category: "Bocas Trails & Culture", duration: "5 hrs", paxRule: "Base 6 pax", rack: 1320.0, net: 1122.0, extraPax: 120, notes: "7:30 AM–1 PM · Finca Montezuma 'Tree-to-Truffle' + Lunch" },
  { id: "r27-trails-wonder", name: "The Dark Lands: Wonderland Trails", category: "Bocas Trails & Culture", duration: "5 hrs", paxRule: "Base 6 pax", rack: 1320.0, net: 1122.0, extraPax: 120, notes: "7:30 AM–1 PM · Guided Tierra Oscura Trek + Lunch" },
  { id: "r27-trails-oreba", name: "Ngäbe-Buglé Tour (Oreba Cooperative)", category: "Bocas Trails & Culture", duration: "6 hrs", paxRule: "Base 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "9:00 AM · Boat to Almirante + Río Oeste + Chocolate + Traditional Lunch" },
  { id: "r27-trails-redfrog", name: "Red Frog Nature (Zipline + Tierra del Encanto)", category: "Bocas Trails & Culture", duration: "6 hrs", paxRule: "Base 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "9:00 AM · Zipline + Reef Snorkel + Waterfall + Lunch" },
  { id: "r27-monkey", name: "Monkey Adventure (Urraca + Zapatilla + Crawl Cay)", category: "Bocas Trails & Culture", duration: "6 hrs", paxRule: "Base 6 pax", rack: 1250.0, net: 1062.5, extraPax: 120, notes: "9:30 AM · Urraca Rescue Center + Zapatilla + Crawl Cay Snorkel" },

  // Clear Boat & River (Base Private Rates Only)
  { id: "r27-river-safari", name: "River Safari (Clear Boat · Birding & Manatees)", category: "Clear Boat & River", duration: "3–4 hrs", paxRule: "Base 6 pax", rack: 1200.0, net: 1020.0, extraPax: 120, notes: "7:00 AM · Protected Wetlands · Drinks, Fruit & Snacks" },
  { id: "r27-cb-pr-coral", name: "Clear Boat: Coral Town Cruise", category: "Clear Boat & River", duration: "2 hrs", paxRule: "Base 8 pax", rack: 590.0, net: 502.0, extraPax: 80, notes: "Flexible start · Swimming allowed (Day Private only)" },
  { id: "r27-cb-pr-sunset", name: "Clear Boat: Sunset Tour", category: "Clear Boat & River", duration: "2 hrs", paxRule: "Base 8 pax", rack: 535.0, net: 455.0, extraPax: 80, notes: "5 PM / 5:30 PM · Sloth sighting & music" },
  { id: "r27-cb-pr-bio", name: "Clear Boat: Bioluminescence Tour", category: "Clear Boat & River", duration: "2 hrs", paxRule: "Base 8 pax", rack: 642.0, net: 546.0, extraPax: 80, notes: "Check Bio Calendar · Night mangrove lagoon tour" },

  // Sportfishing (Base Rates Only)
  { id: "r27-pantera-4", name: "Pantera 27ft Panga (4 hrs)", category: "Sportfishing", duration: "4 hrs", paxRule: "Base 4 pax", rack: 710.7, net: 604.1, notes: "140 hp Suzuki · Jungle rivers & estuaries" },
  { id: "r27-pantera-5", name: "Pantera 27ft Panga (5h Strike Mission)", category: "Sportfishing", duration: "5 hrs", paxRule: "Base 4 pax", rack: 814.2, net: 692.07, notes: "Recommended balance of travel & fishing" },
  { id: "r27-pantera-8", name: "Pantera 27ft Panga (8 hrs Full Day)", category: "Sportfishing", duration: "8 hrs", paxRule: "Base 4 pax", rack: 1124.7, net: 956.0, notes: "Full day estuary & nearshore fishing" },
  { id: "r27-grizzly-4", name: "Grizzly 35ft Sportfish (4 hrs)", category: "Sportfishing", duration: "4 hrs", paxRule: "Base 4 pax", rack: 1618.0, net: 1375.3, extraPax: 50, notes: "Twin 350 hp · Fuel included · Max 8 pax" },
  { id: "r27-grizzly-6", name: "Grizzly 35ft Sportfish (6 hrs)", category: "Sportfishing", duration: "6 hrs", paxRule: "Base 4 pax", rack: 1960.0, net: 1666.0, extraPax: 50, notes: "Tuna tower, outriggers, full cabin · Max 8 pax" },
  { id: "r27-grizzly-8", name: "Grizzly 35ft Sportfish (8 hrs Full Day)", category: "Sportfishing", duration: "8 hrs", paxRule: "Base 4 pax", rack: 2370.5, net: 2014.93, extraPax: 50, notes: "Best offshore season: Feb–May & Sep–Oct" },

  // VIP & Transfers (Base Service Rates)
  { id: "r27-tr-town", name: "Ground Taxi: Near Bocas Town", category: "VIP & Transfers", duration: "One way", paxRule: "Base (Max 5 pax)", rack: 25.0, net: 25.0, notes: "Private taxi near Bocas center" },
  { id: "r27-tr-bluff", name: "Ground Taxi: Bluff / Drago / Remote", category: "VIP & Transfers", duration: "One way", paxRule: "Base (Max 5 pax)", rack: 60.0, net: 60.0, notes: "Range $45 – $60 depending on zone" },
  { id: "r27-support-arch-hd", name: "Support Boat: Archipelago Half Day", category: "VIP & Transfers", duration: "Half Day", paxRule: "Base Boat", rack: 350.0, net: 350.0, notes: "Zapatilla as farthest point" },
  { id: "r27-support-arch-fd", name: "Support Boat: Archipelago Full Day", category: "VIP & Transfers", duration: "Full Day", paxRule: "Base Boat", rack: 600.0, net: 600.0, notes: "Zapatilla as farthest point" },
  { id: "r27-support-escudo", name: "Support Boat: Tiburón / Escudo Full Day", category: "VIP & Transfers", duration: "Full Day", paxRule: "Base Boat", rack: 750.0, net: 750.0, notes: "Full day expedition support" },
  { id: "r27-add-guide-hd", name: "Private Bilingual Guide (Half Day)", category: "VIP & Transfers", duration: "Half Day", paxRule: "Base Add-on", rack: 100.0, net: 100.0, notes: "Dedicated certified guide" },
  { id: "r27-add-guide-fd", name: "Private Bilingual Guide (Full Day)", category: "VIP & Transfers", duration: "Full Day", paxRule: "Base Add-on", rack: 160.0, net: 160.0, notes: "Dedicated certified guide" },
  { id: "r27-vip-chef", name: "Pangea VIP: Private Chef", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "Base Add-on", rack: 700.0, net: 700.0, notes: "Range $300 – $700 personalized menu" },
  { id: "r27-vip-photo", name: "Pangea VIP: Photographer / Videographer", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "Base Add-on", rack: 500.0, net: 500.0, notes: "Range $200 – $500 pro content" },
  { id: "r27-vip-butler", name: "Pangea VIP: Butler / Concierge", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "Base Add-on", rack: 400.0, net: 400.0, notes: "Range $150 – $400 onboard assistance" },
  { id: "r27-vip-bartender", name: "Pangea VIP: Mixology Bartender", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "Base Add-on", rack: 220.0, net: 220.0, notes: "Range $140 – $220 onboard mixology" },
  { id: "r27-vip-spa", name: "Pangea VIP: On-Site Massage / Spa", category: "VIP & Transfers", duration: "Half/Full Day", paxRule: "Base Add-on", rack: 200.0, net: 200.0, notes: "Range $160 – $200 subject to boat/beach space" },
  { id: "r27-vip-paramedic", name: "Pangea VIP: Dedicated Paramedic", category: "VIP & Transfers", duration: "4–6 hrs", paxRule: "Base Add-on", rack: 170.0, net: 170.0, notes: "4–6 hrs medical safety coverage" },
  { id: "r27-vip-nanny", name: "Pangea VIP: Certified Nanny", category: "VIP & Transfers", duration: "Tour", paxRule: "Base Add-on", rack: 140.0, net: 140.0, notes: "Certified childcare onboard" },
  { id: "r27-vip-lifeguard", name: "Pangea VIP: Lifeguard / Aquatic Safety", category: "VIP & Transfers", duration: "4–6 hrs", paxRule: "Base Add-on", rack: 120.0, net: 120.0, notes: "Recommended for kids or high-activity groups" },
];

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
