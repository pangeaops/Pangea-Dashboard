import React, { useState } from 'react';
import { 
  BookOpen, 
  Anchor, 
  MapPin, 
  DollarSign, 
  Users, 
  Menu, 
  X, 
  ChevronRight, 
  Info, 
  Award, 
  Briefcase,
  Leaf,
  Binoculars,
  Waves,
  Clock,
  Eye,
  MessageCircle,
  Compass,
  Zap,
  Mail,
  Copy,
  CheckCircle,
  AlertTriangle,
  HelpCircle,
  FileText,
  ClipboardCheck,
  ShieldAlert,
  Thermometer,
  Smartphone,
  Calendar,
  TrendingUp,
  Star,
  Lock,
  Feather,
  History,
  ExternalLink,
  GraduationCap
} from 'lucide-react';

// --- DATA CONSTANTS ---

const INCLUSIONS_TEXT = "Local Beers (Panama & Cristal), Assorted Drinks (Coca-Cola, Coke Zero, Ginger Ale, Tonic Water, Sparkling/Still Water), Fresh Fruits, and Caribbean Snacks (Empanadas filled with meat, pineapple, or plantain).";

const TOURISM_CONCEPTS = [
  {
    title: "B2C vs. B2B",
    icon: <Users className="w-8 h-8 text-[#ffb519]" />,
    content: "B2C (Business to Consumer) is when we sell directly to the tourist (e.g., a walk-in or website booking). We charge the full 'Rack Rate'. B2B (Business to Business) is when an agency or hotel sells for us. We charge them the 'Net Rate', and they keep the difference (Commission)."
  },
  {
    title: "Understanding Rates",
    icon: <DollarSign className="w-8 h-8 text-[#ffb519]" />,
    content: "RACK RATE: The public price. Never sell below this to a direct client. NET RATE: The price Pangea MUST receive. COMMISSION: The fee paid to the seller (Agency/Hotel). Formula: Rack Rate - Net Rate = Commission."
  },
  {
    title: "FIT vs. Private",
    icon: <Briefcase className="w-8 h-8 text-[#ffb519]" />,
    content: "FIT (Flexible Independent Traveler): These are 'Open/Shared' tours. People buy a ticket and share the boat with strangers. Min 6 pax to operate. PRIVATE: The client 'buys the boat'. Price is flat for up to 6 people. Guaranteed privacy and flexibility."
  }
];

const TRAINING_RESOURCES = [
  {
    category: "Operations System",
    title: "Rezdy Supplier Onboarding",
    link: "https://support.rezdy.com/hc/en-us/articles/19867747792924",
    duration: "~2 Hours",
    focus: "Reservation Input & Manifests",
    cost: "Free / Internal",
    tip: "Skip the 'Masterclass'. Focus on Chapter 1.2 (Details) & 2.1 (Creating Sessions). Learn to check the Manifest daily for upcoming Bioluminescence tours."
  },
  {
    category: "Finance / Admin",
    title: "QuickBooks 2026 Invoicing",
    link: "https://www.youtube.com/watch?v=hthb_jsurok",
    duration: "20 Mins",
    focus: "Invoice Entry",
    cost: "Free",
    tip: "You don't need to be an accountant. Focus on selecting the correct 'Product/Service' (e.g., Coral Restoration) to keep our reporting clean."
  },
  {
    category: "Customer Experience",
    title: "UNWTO: Service in Tourism",
    link: "https://www.unwto-tourismacademy.ie.edu/product/servicio-al-cliente-en-el-sector-turismo",
    duration: "5 Modules",
    focus: "Luxury Guest Orientation",
    cost: "Free Audit",
    tip: "This is the 'Gold Standard'. Pay attention to the journey mapping sections to understand our high-end service pivot."
  },
  {
    category: "Hospitality Skills",
    title: "SafetyCulture Guest Service",
    link: "https://safetyculture.com/library/hospitality/guest-service-in-hospitality-and-tourism",
    duration: "1 Hour",
    focus: "Handling Complaints",
    cost: "Free",
    tip: "Mobile-friendly course! Great for guides to complete on their phone during downtime or boat transit."
  },
  {
    category: "Data Management",
    title: "GoSkills Excel Crash Course",
    link: "https://www.goskills.com/course/learn-excel-tutorial",
    duration: "1.5 Hours",
    focus: "Sorting & Basic Formulas",
    cost: "Free / Cert",
    tip: "Essential for managing manifests and simple math. Focus on sorting lists and sum formulas."
  },
  {
    category: "Advanced Data",
    title: "Airtable Academy",
    link: "https://academy.airtable.com/",
    duration: "1 Hour",
    focus: "Relational Databases",
    cost: "Free / Cert",
    tip: "Learn how to link 'Customers' to 'Tours'. This is how we move beyond simple spreadsheets."
  }
];

const COMMISSION_TIERS = [
  { range: "$0 - $2,999", percent: "0%", note: "Base Target not met" },
  { range: "$3,000 - $6,000", percent: "5%", note: "Starter Tier" },
  { range: "$6,000 - $9,000", percent: "10%", note: "Performance Tier" },
  { range: "$9,000 - $12,000", percent: "15%", note: "High Achiever" },
  { range: "$12,000 - $15,000", percent: "20%", note: "Top Producer" },
  { range: "$15,000+", percent: "SPECIAL BONUS", note: "Manager Approval" },
];

const COMMUNICATION_TEMPLATES = {
  whatsapp: [
    {
      title: "1. Info Request (Before Booking)",
      context: "Send this to gather necessary details before issuing a payment link.",
      text: `To finalize your reservation, could you please provide:

👤 Full Name (Lead Guest)
📧 Email Address
📱 Phone Number
👥 Total Number of Passengers
⚕️ Medical Info / Allergies (Very Important)
👶 Ages of children (if applicable)

Once we have this, we will send you the confirmation details! 🚤`
    },
    {
      title: "2. Payment Link Request",
      context: "Send to secure the booking before confirmation.",
      text: `Hola! 👋

Here is the secure payment link for Order #[Order Number]:
💳 [Insert Payment Link]

Please complete the payment to confirm your booking. We require payment validation before departure. Once received, we will send your final boarding pass! 🎟️`
    },
    {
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

Please arrive 15 minutes early for check-in. Don't forget your sunscreen! ☀️`
    },
    {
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

Thank you!`
    },
    {
      title: "5. Post-Tour Feedback",
      context: "Send 1 hour after the tour ends. Ask politely!",
      text: `Hola [Guest Name]! 🐢

We hope you had an unforgettable time exploring Bocas with us today! 🌊

It was a pleasure hosting you. If you enjoyed the service, our team would truly appreciate a review:

⭐ *TripAdvisor:* [Link]
⭐ *Google:* [Link]

Safe travels and we hope to see you again! 💙`
    },
    {
      title: "Pricing Inquiry (General)",
      context: "Reply to 'How much is the Zapatilla tour?'",
      text: `Hola! Thanks for reaching out to Pangea. 🌴

For the [Tour Name], our rate is $[Rack Rate] per person.

This is a premium experience that includes:
✅ ${INCLUSIONS_TEXT}
✅ Snorkel gear & towels
✅ Captain & Guide

Would you like to book a shared tour or a private boat for your group? 🚤`
    },
    {
      title: "Weather Cancellation",
      context: "Send if Port Captain closes navigation.",
      text: `Hello [Guest Name], this is Pangea Bocas. ⚠️

Safety is our #1 priority. Due to [High Winds/Rough Seas], the Port Captain has restricted navigation today.

Regrettably, we must cancel/reschedule your tour. 🛑

*Options:*
1. Reschedule for [Next Date]
2. Full Refund

Please let us know your preference. We apologize but want to keep you safe! 🙏`
    }
  ],
  email: [
    {
      title: "Official Booking Confirmation",
      subject: "CONFIRMED: Your Pangea Bocas Adventure awaits! [Ref: #12345]",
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
• Camera

NEXT STEPS
----------------------------------------
Please ensure you check your WhatsApp for the Passenger Manifest request, as this is required by the Port Authority prior to departure.

Warm regards,

The Pangea Team
www.pangeabocas.com`
    },
    {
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
Pangea Bocas`
    },
    {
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
Pangea Bocas`
    },
    {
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
Pangea Bocas`
    }
  ]
};

const SALES_PITCHES = [
  {
    title: "Bocas Explorer",
    stops: "Estrella, Pájaro, Piscina, Hospital",
    hook: "A journey through time and tides.",
    narrative: "This isn't just a tour; it's the 'greatest hits' of the archipelago. We take you from the northernmost tip at Bird Island down to the calmest bays of Starfish Beach.",
    ecoHistory: "Hospital Point gets its name from the old United Fruit Company hospital (1900s). The ruins are still visible underwater. Bird Island is a protected sanctuary for the Red-billed Tropicbird—look for their long white tail feathers.",
    wildlife: "Starfish (Oreaster reticulatus), Tropicbirds, Frigatebirds, Reef Fish."
  },
  {
    title: "Bocas Beach Day",
    stops: "Tiburon, Zapatilla, Kusapin",
    hook: "The Robinson Crusoe experience.",
    narrative: "For the beach lover who wants to disconnect. Zapatilla is the postcard image of paradise—raw, undeveloped, and stunningly beautiful.",
    ecoHistory: "Legend says the Zapatilla islands were formed by the 'Footprints of God'. It is a crucial nesting site for the critically endangered Hawksbill Sea Turtle. Kusapin introduces you to the Ngäbe-Buglé territory, where sloths often hang low in the mangroves.",
    wildlife: "Sloths (Kusapin), Sea Turtles (seasonal), Spotted Eagle Rays."
  },
  {
    title: "Snorkel Bocas",
    stops: "Hospital, Polo/Coral, Zapatilla",
    hook: "The underwater rainforest.",
    narrative: "Immerse yourself in the most vibrant ecosystems of the Caribbean. We prioritize clarity and reef health on this route.",
    ecoHistory: "Cayo Coral and Polo Beach act as nurseries for marine life. The coral density here is some of the highest in Panama. We practice 'Look but Don't Touch' to preserve these delicate brain and elkhorn corals.",
    wildlife: "Parrotfish, Lobsters, Spotted Eagle Rays, Brain Coral, Nurse Sharks."
  },
  {
    title: "Red Frog VIP",
    stops: "Dolphins, Red Frog VIP",
    hook: "Jungle mystery meets luxury comfort.",
    narrative: "Start with the magic of wild dolphins in their natural habitat, then transition to the exclusive side of Bastimentos Island.",
    ecoHistory: "The Strawberry Poison-dart Frog (Oophaga pumilio) found here is unique to this island. Their toxicity comes from the specific ants they eat in this jungle! We also strictly follow 'No Chase' rules in Dolphin Bay to respect the resident pod.",
    wildlife: "Bottlenose Dolphins, Strawberry Poison-dart Frogs, White-faced Capuchins."
  },
  {
    title: "Island Bar Crawl",
    stops: "Floating Bars & Blue Coconut",
    hook: "Good vibes on the water.",
    narrative: "Experience the unique 'over-the-water' lifestyle of Bocas. It's not just drinking; it's swimming off the deck, meeting travelers, and catching the sunset from the best vantage point.",
    ecoHistory: "These bars are built on stilts using traditional Caribbean architecture, minimizing impact on the sea floor.",
    wildlife: "Party animals (Humans), occasional Ray passing by."
  },
  {
    title: "Clear Boat: Town & Sunset",
    stops: "Near Isla Colón Coastline",
    hook: "A window to the reef without getting wet.",
    narrative: "Perfect for non-swimmers or families. It feels like flying over the reef. We cruise the coastline of Isla Colón, offering a unique perspective of the vibrant town and the underwater world simultaneously.",
    ecoHistory: "Observe the transition from the bustling town to the quiet turtle grass beds that protect the coast from erosion.",
    wildlife: "Starfish, Needlefish, Snapper, Sea Cucumbers."
  },
  {
    title: "Clear Boat: Bioluminescence",
    stops: "Mangrove Lagoons (Night)",
    hook: "Swimming in stardust.",
    narrative: "A magical phenomenon where the water lights up with every movement. It's like Avatar in real life.",
    ecoHistory: "This light is created by microscopic organisms called 'dinoflagellates'. They emit light as a defense mechanism when disturbed. Bocas has some of the few permanent bio-bays in the world.",
    wildlife: "Glowing Plankton (Dinoflagellates), nocturnal marine life."
  },
  {
    title: "Fishing: Inshore (Family/Fun)",
    stops: "Mangroves, Reef Edges, Calm Bays",
    hook: "The art of the calm catch.",
    narrative: "A relaxing day casting lines in the protected waters of the archipelago. Great for families or those prone to sea sickness.",
    ecoHistory: "We use sustainable catch-and-release practices for certain species. You'll see the intricate mangrove root systems that serve as the nursery for these fish.",
    wildlife: "Snook, Mangrove Snapper, Jack Crevalle, Barracuda."
  },
  {
    title: "Fishing: Offshore (Sport)",
    stops: "Deep Sea, Drop-offs",
    hook: "The adrenaline of the deep.",
    narrative: "Heading out to the deep blue where the giants hunt. This is for the serious angler looking for the fight and the prize.",
    ecoHistory: "Respecting the ocean's apex predators. We adhere to local fishing seasons to ensure stock sustainability.",
    wildlife: "Yellowfin Tuna, Wahoo, Mahi Mahi, King Mackerel."
  }
];

const BOATS = [
  {
    name: "La Veronica",
    size: "32 ft",
    capacity: "10 Pax",
    hourlyRate: 235.40,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Private Charters / Families",
    features: ["Freshwater Supply", "Restroom", "Snorkel Gear", "Starlink Wi-Fi"],
    desc: "Versatile boat perfect for small groups. Reliable and comfortable for full days."
  },
  {
    name: "Sofia Anya",
    size: "34 ft",
    capacity: "12 Pax",
    hourlyRate: 257.00,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Relaxing Excursions / Adventure",
    features: ["Freshwater Supply", "Restroom", "Starlink Internet", "Full Safety Gear"],
    desc: "Slightly larger, perfect for mid-sized groups seeking comfort and connectivity."
  },
  {
    name: "La Beatriz",
    size: "39 ft",
    capacity: "14 Pax (Fishing Capable)",
    hourlyRate: 342.00,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Fishing & Coastal Cruising",
    features: ["2 Livewells", "Insulated Catch Storage", "Restroom", "Starlink"],
    desc: "The ONLY boat used for Fishing Trips. Equipped for offshore and inshore action."
  },
  {
    name: "Nana del Mar",
    size: "46 ft",
    capacity: "40 Pax",
    hourlyRate: 470.00,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Groups / Corporate / Events",
    features: ["Luxury Seating", "Restrooms", "Premium Sound", "Starlink"],
    desc: "The flagship for large groups. High-end experience for corporate events or big families."
  },
  {
    name: "Amelia del Mar",
    size: "46 ft",
    capacity: "40 Pax",
    hourlyRate: 470.00,
    minHours: 4,
    basePax: 6,
    extraPaxPrice: 120,
    type: "Groups / Corporate / Events",
    features: ["Luxury Seating", "Restrooms", "Premium Sound", "Starlink"],
    desc: "Sister ship to Nana del Mar. Identical specs, perfect for double-bookings or massive events."
  },
  {
    name: "Pangea Clear Boat",
    size: "25 ft",
    capacity: "12 Pax (Rental) / 10 Pax (Tour)",
    hourlyRate: 235.00,
    minHours: 2,
    basePax: 6,
    extraPaxPrice: 80,
    type: "Short Scenic Tours",
    features: ["100% Transparent Hull", "Dry Underwater Viewing"],
    desc: "For those who want to see marine life without getting wet. Operates near Isla Colón."
  }
];

const DESTINATIONS = [
  {
    name: "Escudo de Veraguas",
    tag: "The Crown Jewel",
    desc: "A remote, isolated island formed by rising sea levels 9,000 years ago. It is a biological time capsule.",
    highlights: ["Turquoise waters", "Primary forests", "Indigenous Ngäbe-Buglé communities"],
    fauna: [
      { name: "Pygmy Sloth (Bradypus pygmaeus)", detail: "CRITICALLY ENDANGERED. Found ONLY here. Smaller than mainland sloths, feeds on mangroves." },
      { name: "Golden-collared Manakin", detail: "Endemic subspecies found in the interior forests." },
      { name: "Snowy Egret", detail: "Often seen fishing in the shallow mangroves." }
    ],
    flora: "Unique mangrove forests that are transparent (no silt), primary rainforest with towering trees.",
    talkingPoint: "This is a Protected Landscape. We must respect the local communities and never touch the wildlife."
  },
  {
    name: "Cayo Zapatilla (1 & 2)",
    tag: "National Marine Park",
    desc: "Two uninhabited islands surrounded by a coral reef ring. Part of the Bastimentos National Marine Park.",
    highlights: ["No buildings/infrastructure", "Pure white sand", "Turtle nesting sites"],
    fauna: [
      { name: "Hawksbill Turtle", detail: "Critically endangered. Zapatilla is a key nesting site (May-Nov)." },
      { name: "Leatherback Turtle", detail: "The largest sea turtle; occasionally nests here." },
      { name: "Parrotfish", detail: "Critical for reef health; seen while snorkeling." }
    ],
    flora: "Coconut palms, Sea Grapes (Coccoloba uvifera), and Almond trees offering natural shade.",
    talkingPoint: "These islands are locally known as the 'Footprint Islands' because legend says they were formed by the feet of God."
  },
  {
    name: "Starfish Beach (Playa Estrella)",
    tag: "Family Favorite",
    desc: "A lagoon-like beach on the leeward side of Isla Colón. Famous for its calm, shallow waters.",
    highlights: ["Paddleboarding", "Local food shacks", "Shallow entry"],
    fauna: [
      { name: "Red Cushion Sea Star (Oreaster reticulatus)", detail: "DO NOT TOUCH. Lifting them out of water causes embolisms and death." },
      { name: "Stingrays", detail: "Often glide through the shallow grass beds." }
    ],
    flora: "Backed by lush jungle and mangroves that prevent erosion.",
    talkingPoint: "Strict Rule: Starfish must remain underwater at all times. Photos must be taken through the water."
  },
  {
    name: "Bird Island (Isla Pájaro)",
    tag: "Audubon Paradise",
    desc: "A rocky formation in the open ocean. We do not dock; we circle to observe the nesting colonies.",
    highlights: ["Dramatic cliffs", "Ocean swell", "Nesting birds"],
    fauna: [
      { name: "Red-billed Tropicbird (Phaethon aethereus)", detail: "The STAR. Panama's only nesting site for this species. Look for the long tail streamers." },
      { name: "Brown Booby", detail: "Large seabirds often seen diving for fish." },
      { name: "Magnificent Frigatebird", detail: "The 'pirates of the sky' with large wingspans." }
    ],
    flora: "Hardy scrub vegetation clinging to cliffs, resistant to salt spray.",
    talkingPoint: "This island is crucial for bird reproduction. The geology is spectacular—look for the natural archways."
  },
  {
    name: "Dolphin Bay (Bahía Delfines)",
    tag: "Lagoon Ecosystem",
    desc: "A calm bay surrounded by mangroves, acting as a nursery for marine life and a home for dolphins.",
    highlights: ["Calm waters", "Jellyfish alley", "Mangrove tunnels"],
    fauna: [
      { name: "Bottlenose Dolphin", detail: "A semi-resident pod. They do not migrate, they live here year-round." },
      { name: "Upside-down Jellyfish (Cassiopea)", detail: "Found on the muddy bottom, filtering water." }
    ],
    flora: "Red Mangroves (Rhizophora mangle) with prop roots that shelter juvenile fish.",
    talkingPoint: "We follow strict 'No Chase' policies. We put the engine in neutral and let the dolphins come to us if they choose."
  },
  {
    name: "Red Frog Beach",
    tag: "Jungle & Surf",
    desc: "Located on Bastimentos. A surf beach backed by deep jungle. We access via the calm marina side.",
    highlights: ["La Rosa Beach Club", "Surfing breaks", "Jungle trails"],
    fauna: [
      { name: "Strawberry Poison-dart Frog (Oophaga pumilio)", detail: "Tiny (fingernail size). The Bastimentos morph is typically red with black spots." },
      { name: "Three-toed Sloth", detail: "Often seen in the Cecropia trees along the path." },
      { name: "White-faced Capuchin Monkey", detail: "Intelligent and active in the canopy." }
    ],
    flora: "Heliconias, Ginger flowers, and massive canopy trees.",
    talkingPoint: "While the frogs are 'poisonous', they lose toxicity in captivity because their poison comes from the ants they eat in this specific jungle."
  }
];

const PRICING_DATA = {
  shared: [
    { name: "Bocas Explorer", rack: 203, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { name: "Bocas Beach Day", rack: 254, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { name: "Snorkel Bocas", rack: 171, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { name: "Red Frog VIP", rack: 192, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { name: "Island Bar Crawl", rack: 64.20, category: "Day Trip (FIT)", details: "Min 6 Pax to Open" },
    { name: "Clear Boat: Sunset/Town", rack: 54, category: "Clear Boat (FIT)", details: "Min 6 Pax to Open" },
    { name: "Clear Boat: Bio", rack: 64.20, category: "Clear Boat (FIT)", details: "Min 6 Pax to Open" }
  ],
  privates: [
    { name: "Bocas Explorer", rack: 1605, category: "Private Charter", details: "Base 6 Pax" },
    { name: "Bocas Beach Day", rack: 1819, category: "Private Charter", details: "Base 6 Pax" },
    { name: "Snorkel Bocas", rack: 1552, category: "Private Charter", details: "Base 6 Pax" },
    { name: "Red Frog VIP", rack: 1766, category: "Private Charter", details: "Base 6 Pax" },
    { name: "Island Bar Crawl", rack: 642, category: "Private Charter", details: "Base 5 Pax" },
    { name: "Clear Boat: Sunset/Town", rack: 535, category: "Private Clear Boat", details: "Flat Rate" },
    { name: "Clear Boat: Bio", rack: 642, category: "Private Clear Boat", details: "Flat Rate" }
  ],
  rentals: [
    { name: "Clear Boat 25ft", rack: 235, category: "Boat Rental", details: "Per Hour (Min 2h)" },
    { name: "La Veronica 32ft", rack: 235.40, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { name: "Sofia Anya 34ft", rack: 257, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { name: "La Beatriz 39ft", rack: 342, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { name: "Nana del Mar 46ft", rack: 470, category: "Boat Rental", details: "Per Hour (Min 4h)" },
    { name: "Amelia del Mar 46ft", rack: 470, category: "Boat Rental", details: "Per Hour (Min 4h)" }
  ],
  fishing: [
    { name: "Inshore Half Day (4hrs)", rack: 1712, category: "Fishing", details: "Max 6 Pax" },
    { name: "Inshore Full Day (8hrs)", rack: 2461, category: "Fishing", details: "Max 6 Pax" },
    { name: "Offshore Half Day (4hrs)", rack: 1926, category: "Fishing", details: "Max 6 Pax" },
    { name: "Offshore Full Day (8hrs)", rack: 2782, category: "Fishing", details: "Max 6 Pax" }
  ],
  groups: [
    { name: "Bocas Explorer", rack: 203, groupRate: 182, partnerNet: 162 },
    { name: "Bocas Beach Day", rack: 254, groupRate: 228, partnerNet: 203 },
    { name: "Snorkel Bocas", rack: 171, groupRate: 154, partnerNet: 137 },
    { name: "Red Frog VIP", rack: 192, groupRate: 173, partnerNet: 154 },
    { name: "Island Bar Crawl", rack: 64.20, groupRate: 58, partnerNet: 51 },
    { name: "Clear Boat: Sunset/Town", rack: 54, groupRate: 49, partnerNet: 42 },
    { name: "Clear Boat: Bio", rack: 64.20, groupRate: 58, partnerNet: 51 }
  ]
};

// --- COMPONENTS ---

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = "brand" }) => {
  const styles = {
    brand: "bg-[#ffb519] text-[#1a1a1a]",
    dark: "bg-[#1a1a1a] text-white",
    outline: "border border-[#1a1a1a] text-[#1a1a1a]",
    nature: "bg-emerald-100 text-emerald-800"
  };
  return (
    <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${styles[color] || styles.brand}`}>
      {children}
    </span>
  );
};

const SectionHeader = ({ title, subtitle }) => (
  <div className="mb-6 border-l-4 border-[#ffb519] pl-4">
    <h2 className="text-2xl font-bold text-[#1a1a1a]">{title}</h2>
    {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
  </div>
);

// --- MAIN APP ---

export default function PangeaTrainingApp() {
  const [activeTab, setActiveTab] = useState('welcome');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'welcome', label: 'Start Here', icon: <BookOpen size={20} /> },
    { id: 'resources', label: 'External Training', icon: <GraduationCap size={20} /> },
    { id: 'templates', label: 'Templates', icon: <Copy size={20} /> },
    { id: 'pricing', label: 'Pricing Matrix', icon: <DollarSign size={20} /> },
    { id: 'sales', label: 'Sales Playbook', icon: <MessageCircle size={20} /> },
    { id: 'commissions', label: 'CX Commissions', icon: <TrendingUp size={20} /> },
    { id: 'tourism101', label: 'Tourism 101', icon: <Award size={20} /> },
    { id: 'fleet', label: 'Our Fleet', icon: <Anchor size={20} /> },
    { id: 'destinations', label: 'Destinations', icon: <MapPin size={20} /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'welcome':
        return <WelcomeModule changeTab={setActiveTab} />;
      case 'resources':
        return <ResourcesModule />;
      case 'templates':
        return <TemplatesModule />;
      case 'sales':
        return <SalesModule />;
      case 'commissions':
        return <CommissionsModule />;
      case 'tourism101':
        return <TourismModule />;
      case 'pricing':
        return <PricingModule />;
      case 'fleet':
        return <FleetModule />;
      case 'destinations':
        return <DestinationsModule />;
      default:
        return <WelcomeModule changeTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#1a1a1a] flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-[#1a1a1a] text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <span className="font-bold text-xl tracking-wider">PANGEA <span className="text-[#ffb519]">TRAINING</span></span>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="text-[#ffb519]" /> : <Menu className="text-[#ffb519]" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-[#1a1a1a] text-gray-300 transition-transform transform 
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        md:translate-x-0 md:relative md:flex md:flex-col
      `}>
        <div className="p-6 border-b border-gray-800">
          <h1 className="text-2xl font-bold text-white tracking-wider">PANGEA</h1>
          <p className="text-xs text-[#ffb519] font-bold tracking-[0.2em] mt-1">OPERATIONS ACADEMY</p>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                activeTab === item.id 
                  ? 'bg-[#ffb519] text-[#1a1a1a] font-bold shadow-md' 
                  : 'hover:bg-gray-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 bg-gray-900 m-4 rounded-xl border border-gray-800">
          <p className="text-xs text-[#ffb519] uppercase font-bold mb-2">Quick Tip</p>
          <p className="text-xs text-gray-300 leading-relaxed">
            Always verify the <strong>Min Pax (6)</strong> for open tours before confirming a departure!
          </p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

// --- MODULE 1: WELCOME & DASHBOARD ---
const WelcomeModule = ({ changeTab }) => (
  <div className="space-y-8 animate-fade-in">
    {/* Header */}
    <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#ffb519] rounded-full opacity-10 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="relative z-10">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome to Pangea Operations.</h1>
        <p className="text-lg text-gray-300 max-w-2xl leading-relaxed border-l-4 border-[#ffb519] pl-4">
          This dashboard is your command center. Follow these protocols daily to ensure seamless operations.
        </p>
      </div>
    </div>

    {/* ALERT: DISCOUNT POLICY */}
    <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-xl shadow-sm">
      <div className="flex items-start">
        <AlertTriangle className="text-red-600 w-8 h-8 mr-4 flex-shrink-0" />
        <div>
          <h3 className="text-lg font-bold text-red-900">STRICT DISCOUNT POLICY</h3>
          <p className="text-red-800 text-sm mt-1">
            Any discount outside of official promotions <strong>MUST</strong> be approved by Operations or the CEO.
            <br/>
            ⚠️ <strong>Warning:</strong> If you offer a discount without approval, the difference will be deducted directly from your commission.
          </p>
        </div>
      </div>
    </div>

    {/* Daily Operations Dashboard */}
    <div className="grid md:grid-cols-2 gap-6">
      
      {/* 3 PM Protocol */}
      <Card className="p-6 border-t-4 border-t-red-500">
        <div className="flex items-center mb-4">
          <Clock className="text-red-500 w-6 h-6 mr-2" />
          <h3 className="text-xl font-bold text-[#1a1a1a]">End of Day Protocol (3:00 PM)</h3>
        </div>
        <ul className="space-y-3">
          {[
            "Send 'Upcoming Reservations Report' for tomorrow.",
            "If tours are confirmed: Order Snacks (Empanadas/Fruit).",
            "Send pending Payment Links to unconfirmed guests.",
            "Verify all Waivers are signed online.",
            "Request 'Zarpe' info (Names/Ages/ID/Nationality) from clients."
          ].map((item, i) => (
            <li key={i} className="flex items-start text-sm text-gray-700">
              <CheckCircle size={16} className="text-gray-400 mr-2 mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Weekly & Sales */}
      <Card className="p-6 border-t-4 border-t-blue-500">
        <div className="flex items-center mb-4">
          <Calendar className="text-blue-500 w-6 h-6 mr-2" />
          <h3 className="text-xl font-bold text-[#1a1a1a]">Weekly & Monthly Tasks</h3>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="font-bold text-sm text-gray-800 mb-1">Mondays:</h4>
            <p className="text-xs text-gray-600">Send full weekly report. Audit all upcoming customers for missing payments or waivers.</p>
          </div>
          <div>
            <h4 className="font-bold text-sm text-gray-800 mb-1">Sales Log (Monthly):</h4>
            <div className="bg-blue-50 p-2 rounded border border-blue-100 mb-2">
              <p className="text-[10px] text-blue-800 font-bold uppercase">🚨 No Log = No Commission</p>
            </div>
            <p className="text-xs text-gray-600">Record EVERY sale with:</p>
            <div className="flex flex-wrap gap-2 mt-1">
              {["Order #", "Client Name", "Amount ($)", "Source"].map(tag => (
                <span key={tag} className="text-[10px] bg-blue-50 text-blue-800 px-2 py-1 rounded border border-blue-100">{tag}</span>
              ))}
            </div>
            <p className="text-[10px] text-gray-400 mt-1 italic">Sources: WhatsApp, Website, Email, Ads, Front Desk</p>
          </div>
        </div>
      </Card>

      {/* Office Rules */}
      <Card className="p-6 border-t-4 border-t-[#ffb519] md:col-span-2">
        <div className="flex items-center mb-4">
          <ShieldAlert className="text-[#ffb519] w-6 h-6 mr-2" />
          <h3 className="text-xl font-bold text-[#1a1a1a]">Office Rules & Security</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center text-sm font-bold text-gray-800">
              <Thermometer size={16} className="mr-2 text-blue-400" /> Environment
            </div>
            <p className="text-xs text-gray-600">
              • Turn on TVs upon arrival.<br/>
              • Keep AC between <strong>22°C - 24°C</strong>.<br/>
              • <strong>Door Policy:</strong> Keep front door CLOSED if AC is on.
            </p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center text-sm font-bold text-gray-800">
              <ShieldAlert size={16} className="mr-2 text-red-500" /> Security
            </div>
            <p className="text-xs text-gray-600">
              • <strong>NEVER</strong> leave the door open if reception is empty.<br/>
              • <strong>NO</strong> unauthorized entry (ask first).<br/>
              • <strong>Mr. Marshall:</strong> He is NOT here until confirmed available.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center text-sm font-bold text-gray-800">
              <Smartphone size={16} className="mr-2 text-green-500" /> Communication
            </div>
            <p className="text-xs text-gray-600">
              • <strong>NO</strong> personal phones for client contact.<br/>
              • Use ONLY company channels.<br/>
              • Be on time every day.
            </p>
          </div>
        </div>
      </Card>
    </div>

    {/* Quick Links */}
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => changeTab('pricing')}>
        <div className="w-12 h-12 bg-[#ffb519] rounded-full flex items-center justify-center text-[#1a1a1a] mb-4 group-hover:scale-110 transition-transform">
          <DollarSign size={24} />
        </div>
        <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">Master the Rates</h3>
        <p className="text-gray-500 text-sm">Agency Tiers (15% vs 20%), Groups, & Private Tours.</p>
      </Card>

      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => changeTab('templates')}>
        <div className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center text-[#ffb519] mb-4 group-hover:scale-110 transition-transform">
          <Copy size={24} />
        </div>
        <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">Templates</h3>
        <p className="text-gray-500 text-sm">Payment links, Confirmations, Feedback, and Weather alerts.</p>
      </Card>

      <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer group" onClick={() => changeTab('sales')}>
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-[#1a1a1a] mb-4 group-hover:scale-110 transition-transform">
          <MessageCircle size={24} />
        </div>
        <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">Sales Playbook</h3>
        <p className="text-gray-500 text-sm">Scripts for selling Day Trips and Custom Rentals.</p>
      </Card>
    </div>
  </div>
);

// --- MODULE: RESOURCES (NEW) ---
const ResourcesModule = () => (
  <div className="space-y-8 animate-fade-in">
    <SectionHeader 
      title="External Training Resources" 
      subtitle="Mandatory certifications and skills for the Pangea team." 
    />

    <div className="grid md:grid-cols-2 gap-6">
      {TRAINING_RESOURCES.map((res, idx) => (
        <Card key={idx} className="p-6 border-l-4 border-l-[#ffb519] hover:shadow-md transition-all">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-bold text-[#ffb519] uppercase tracking-wider">{res.category}</span>
            <Badge color="nature">{res.cost}</Badge>
          </div>
          
          <h3 className="text-lg font-bold text-[#1a1a1a] mb-2 flex items-center">
            {res.title}
            <a href={res.link} target="_blank" rel="noopener noreferrer" className="ml-2 text-blue-500 hover:text-blue-700">
              <ExternalLink size={16} />
            </a>
          </h3>
          
          <div className="flex items-center text-xs text-gray-500 mb-4 space-x-4">
            <span className="flex items-center"><Clock size={14} className="mr-1"/> {res.duration}</span>
            <span className="flex items-center"><Award size={14} className="mr-1"/> {res.focus}</span>
          </div>

          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <p className="text-xs text-gray-700 leading-relaxed">
              <strong className="text-[#1a1a1a]">Study Focus:</strong> {res.tip}
            </p>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// --- MODULE: TEMPLATES ---
const TemplatesModule = () => (
  <div className="space-y-8 animate-fade-in">
    <SectionHeader 
      title="Communication Templates" 
      subtitle="Standardized responses for consistent, professional service." 
    />

    <div className="grid lg:grid-cols-2 gap-8">
      {/* WhatsApp Section */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center border-b pb-2">
          <MessageCircle className="mr-2 text-green-600" /> WhatsApp Quick Replies
        </h3>
        {COMMUNICATION_TEMPLATES.whatsapp.map((t, idx) => (
          <Card key={idx} className="p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-[#1a1a1a]">{t.title}</h4>
              <Badge color="outline">WhatsApp</Badge>
            </div>
            <p className="text-xs text-gray-500 mb-3 italic">{t.context}</p>
            <div className="bg-green-50 p-4 rounded-lg border border-green-100 text-sm text-gray-800 font-mono whitespace-pre-wrap">
              {t.text}
            </div>
          </Card>
        ))}
      </div>

      {/* Email Section */}
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center border-b pb-2">
          <Mail className="mr-2 text-blue-600" /> Formal Email Templates
        </h3>
        {COMMUNICATION_TEMPLATES.email.map((t, idx) => (
          <Card key={idx} className="p-5 hover:shadow-md transition-shadow">
             <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-[#1a1a1a]">{t.title}</h4>
              <Badge color="outline">Email</Badge>
            </div>
            <div className="bg-gray-100 p-2 rounded mb-3 text-xs text-gray-600">
              <strong>Subject:</strong> {t.subject}
            </div>
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 text-sm text-gray-800 font-mono whitespace-pre-wrap h-64 overflow-y-auto">
              {t.body}
            </div>
          </Card>
        ))}
      </div>
    </div>
  </div>
);

// --- MODULE: SALES PLAYBOOK ---
const SalesModule = () => (
  <div className="space-y-8 animate-fade-in">
    <SectionHeader 
      title="Sales Playbook" 
      subtitle="Don't just sell a ticket. Sell the story of Pangea." 
    />

    {/* Section 1: Day Trip Pitches */}
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center">
        <Feather className="mr-2 text-[#ffb519]" /> Day Trip Narratives
      </h3>
      <div className="grid md:grid-cols-2 gap-6">
        {SALES_PITCHES.map((pitch, idx) => (
          <Card key={idx} className="p-6 border-t-4 border-t-[#ffb519] hover:shadow-md transition-shadow">
            <h4 className="text-lg font-bold text-[#1a1a1a] mb-1">{pitch.title}</h4>
            <p className="text-xs text-gray-500 mb-3 font-mono">{pitch.stops}</p>
            
            <p className="text-sm font-semibold text-[#1a1a1a] mb-4 italic border-l-2 border-[#ffb519] pl-3">
              "{pitch.hook}"
            </p>
            
            <div className="space-y-4">
              <div>
                <h5 className="text-xs font-bold uppercase text-gray-400 mb-1">The Story (Sell this!)</h5>
                <p className="text-sm text-gray-700 leading-relaxed">{pitch.narrative}</p>
              </div>
              
              <div>
                <h5 className="text-xs font-bold uppercase text-gray-400 mb-1">Eco & History Context</h5>
                <p className="text-sm text-gray-600 leading-relaxed flex items-start">
                  <History size={14} className="mr-1 mt-0.5 flex-shrink-0 text-blue-400"/>
                  {pitch.ecoHistory}
                </p>
              </div>

              <div className="bg-emerald-50 p-2 rounded text-xs text-emerald-800 flex items-start border border-emerald-100">
                <Binoculars size={14} className="mr-2 mt-0.5 flex-shrink-0" />
                <span><strong>Wildlife:</strong> {pitch.wildlife}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>

    {/* Section 2: Rental Strategy */}
    <div className="bg-[#1a1a1a] text-white rounded-2xl p-8 mt-8">
      <div className="flex items-center mb-6">
        <Compass className="text-[#ffb519] w-8 h-8 mr-3" />
        <div>
          <h3 className="text-2xl font-bold">Boat Rental Strategy</h3>
          <p className="text-gray-400 text-sm">Don't just sell a boat. Sell the freedom of time.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div>
          <h4 className="text-[#ffb519] font-bold mb-3 uppercase tracking-wider text-sm">Step 1: The Interview</h4>
          <p className="text-gray-300 text-sm leading-relaxed">
            Stop and ask before you quote. 
            <br/><br/>
            <em>"What are you dreaming of seeing? Do you want to swim with starfish, see sloths, or just drink cocktails in the water?"</em>
          </p>
        </div>
        <div>
          <h4 className="text-[#ffb519] font-bold mb-3 uppercase tracking-wider text-sm">Step 2: The Reality Check</h4>
          <p className="text-gray-300 text-sm leading-relaxed">
            Match their dream to the rental hours.
            <br/><br/>
            <strong>4 Hours?</strong> Stick to nearby: Starfish Beach & Bird Island OR Dolphin Bay & Coral Cay.
            <br/>
            <strong>6+ Hours?</strong> Unlock Zapatilla. Explain they need the time to truly enjoy the remote islands.
          </p>
        </div>
        <div>
          <h4 className="text-[#ffb519] font-bold mb-3 uppercase tracking-wider text-sm">Step 3: The Close</h4>
          <p className="text-gray-300 text-sm leading-relaxed">
            Reinforce the value of private.
            <br/><br/>
            <em>"With a private rental, you control the playlist, the cooler, and the clock. If you like a spot, we stay. If you're bored, we move."</em>
          </p>
        </div>
      </div>
    </div>

    {/* Section 3: Activation Logic */}
    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 flex items-start space-x-4">
      <Zap className="text-[#ffb519] w-8 h-8 flex-shrink-0" />
      <div>
        <h4 className="text-lg font-bold text-[#1a1a1a] mb-2">How do we activate boats?</h4>
        <p className="text-sm text-gray-700 leading-relaxed">
          For <strong>Shared Tours (FIT)</strong>, we do NOT promise a specific boat name to the client. We optimize based on the total passenger count for the day.
        </p>
        <ul className="mt-2 space-y-1 text-sm text-gray-600 list-disc list-inside">
          <li><strong>6-10 Pax:</strong> La Veronica or Clear Boat Tour</li>
          <li><strong>10-12 Pax:</strong> Sofia Anya</li>
          <li><strong>12-14 Pax:</strong> La Beatriz</li>
          <li><strong>15+ Pax:</strong> Nana del Mar</li>
        </ul>
      </div>
    </div>
  </div>
);

// --- MODULE: CX COMMISSIONS ---
const CommissionsModule = () => (
  <div className="space-y-8 animate-fade-in">
    <SectionHeader 
      title="CX Agent Commissions" 
      subtitle="Track your bi-weekly sales targets and unlock higher earnings." 
    />
    
    <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffb519] rounded-full opacity-10 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="relative z-10">
            <div className="flex items-center mb-6">
                <Lock className="text-[#ffb519] w-8 h-8 mr-3" />
                <div>
                    <h3 className="text-2xl font-bold">Internal Commission Structure</h3>
                    <p className="text-gray-400 text-sm">For CX Service Agents Only</p>
                </div>
            </div>
            
            <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
                {COMMISSION_TIERS.map((tier, idx) => (
                <div key={idx} className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center transition-all ${
                    idx === COMMISSION_TIERS.length - 1 ? 'bg-[#ffb519] text-[#1a1a1a] border-[#ffb519] shadow-lg transform scale-105' : 'bg-slate-700 border-slate-600'
                }`}>
                    <span className="text-[10px] uppercase tracking-wider font-bold mb-2 opacity-70">{tier.range}</span>
                    <span className="text-3xl font-black mb-1">{tier.percent}</span>
                    <span className="text-[10px] font-medium">{tier.note}</span>
                </div>
                ))}
            </div>
        </div>
    </div>

    <div className="mt-8 bg-blue-50 text-blue-800 text-sm p-6 rounded-xl border border-blue-100">
        <h4 className="font-bold mb-2 flex items-center"><Info size={18} className="mr-2"/> Rules of Engagement</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Commission is calculated on <strong>RACK Pricing</strong> (excluding taxes) and is subject to <strong>overall performance</strong>.</li>
            <li>You <strong>MUST</strong> submit your Sales Log to receive payment. No log = No pay.</li>
            <li><strong>Unauthorized Discounts:</strong> If you offer a discount without Operations/CEO approval, the difference will be deducted directly from your commission.</li>
            <li>Sales periods are bi-weekly. Targets reset every two weeks.</li>
        </ul>
    </div>
  </div>
);

// --- MODULE 2: TOURISM 101 ---
const TourismModule = () => (
  <div className="space-y-8 animate-fade-in">
    <SectionHeader 
      title="Tourism Industry 101" 
      subtitle="Understanding how the money flows is crucial for Operations & Reservations."
    />

    <div className="grid md:grid-cols-1 gap-6">
      {TOURISM_CONCEPTS.map((concept, idx) => (
        <Card key={idx} className="p-6 border-l-4 border-l-[#ffb519]">
          <div className="flex items-start space-x-4">
            <div className="mt-1 flex-shrink-0">{concept.icon}</div>
            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">{concept.title}</h3>
              <p className="text-gray-600 leading-relaxed">{concept.content}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>

    <div className="bg-[#1a1a1a] text-gray-300 p-6 rounded-xl mt-8 border border-gray-800">
      <h4 className="text-[#ffb519] font-bold mb-4 flex items-center"><Info className="mr-2"/> Why do we pay commissions?</h4>
      <p>
        We pay commissions (approx 10-15%) to agencies and hotels because they act as our extended sales team. 
        Without them, we would have to spend significantly more on marketing to get those same customers. 
        <strong className="text-white"> Never discuss Net Rates with a tourist.</strong> Net rates are confidential business data.
      </p>
    </div>
  </div>
);

// --- MODULE 3: PRICING MATRIX ---
const PricingModule = () => {
  // Helper to calculate percentages
  const calcRate = (rack, percent) => (rack - (rack * percent)).toFixed(2);
  const calcComm = (rack, percent) => (rack * percent).toFixed(2);

  // Combine all data for unified tables
  const allProducts = [
    ...PRICING_DATA.shared,
    ...PRICING_DATA.privates,
    ...PRICING_DATA.rentals,
    ...PRICING_DATA.fishing
  ];

  const PricingTable = ({ title, discount, colorClass, bgClass, subHeader }) => (
    <div className="mb-12">
        <div className={`p-4 rounded-t-xl border-b ${bgClass}`}>
            <h3 className={`text-lg font-bold ${colorClass}`}>{title}</h3>
            {subHeader && <p className="text-xs text-gray-600 mt-1">{subHeader}</p>}
        </div>
        <div className="overflow-x-auto border border-gray-200 rounded-b-xl">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                        <th className="p-4">Product Name</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Details</th>
                        <th className="p-4 text-[#ffb519]">Rack Rate</th>
                        <th className={`p-4 ${colorClass}`}>Net Rate ({discount * 100}%)</th>
                        <th className="p-4 text-gray-400">Commission</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                    {allProducts.map((item, i) => (
                        <tr key={i} className="hover:bg-gray-50">
                            <td className="p-4 font-bold text-[#1a1a1a]">{item.name}</td>
                            <td className="p-4 text-xs text-gray-500 font-medium">{item.category}</td>
                            <td className="p-4 text-xs text-gray-500">{item.details || "-"}</td>
                            <td className="p-4 font-bold text-[#1a1a1a] border-l border-gray-100">${item.rack.toFixed(2)}</td>
                            <td className={`p-4 font-bold ${colorClass} bg-opacity-10`}>${calcRate(item.rack, discount)}</td>
                            <td className="p-4 text-gray-400 text-xs">${calcComm(item.rack, discount)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <SectionHeader title="2026 Consolidated Pricing Matrix" subtitle="One source of truth for all partners." />

      {/* TABLE 1: 15% STANDARD */}
      <PricingTable 
        title="Tier 1: Standard Agencies (15%)" 
        subHeader="Applies to: Small agencies, Local Hotels, Hostels, Independent sellers."
        discount={0.15} 
        colorClass="text-blue-700"
        bgClass="bg-blue-50"
      />

      {/* TABLE 2: 20% PARTNERS */}
      <PricingTable 
        title="Tier 2: Key Partners (20%)" 
        subHeader="Specific contracts ONLY: Ogaya, EcoCircuitos, Panama Trails, PMA Group."
        discount={0.20} 
        colorClass="text-purple-700"
        bgClass="bg-purple-50"
      />

      {/* TABLE 3: GROUPS */}
      <div className="mb-12">
        <div className="p-4 rounded-t-xl border-b bg-emerald-50">
            <h3 className="text-lg font-bold text-emerald-800">Group Rates (8+ Pax)</h3>
            <p className="text-xs text-emerald-700 mt-1">Wholesalers & Direct Large Groups. Includes snacks/drinks. Lunch excluded.</p>
        </div>
        <div className="overflow-x-auto border border-gray-200 rounded-b-xl">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                        <th className="p-4">Tour Name</th>
                        <th className="p-4 text-gray-400">Standard Rack</th>
                        <th className="p-4 text-[#1a1a1a]">Group Rate (Direct)</th>
                        <th className="p-4 text-emerald-700">Group Net (Partner)</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                    {PRICING_DATA.groups.map((item, i) => (
                        <tr key={i} className="hover:bg-emerald-50/30">
                            <td className="p-4 font-bold text-[#1a1a1a]">{item.name}</td>
                            <td className="p-4 text-xs text-gray-400 line-through">${item.rack.toFixed(2)}</td>
                            <td className="p-4 font-bold text-[#1a1a1a]">${item.groupRate.toFixed(2)} <span className="text-[10px] text-gray-400 font-normal">/pp</span></td>
                            <td className="p-4 font-bold text-emerald-700">${item.partnerNet.toFixed(2)} <span className="text-[10px] text-emerald-400 font-normal">/pp</span></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>

    </div>
  );
};

// --- MODULE 4: FLEET ---
const FleetModule = () => (
  <div className="space-y-6 animate-fade-in">
    <SectionHeader title="Our Fleet" subtitle="Matching the right client to the right boat." />
    
    <div className="grid md:grid-cols-2 gap-6">
      {BOATS.map((boat, idx) => (
        <Card key={idx} className="flex flex-col border-t-4 border-t-[#ffb519]">
          <div className="bg-gray-100 h-32 flex items-center justify-center text-[#1a1a1a]">
            {boat.name.includes("Clear") ? <Eye size={48} /> : <Anchor size={48} />}
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-bold text-[#1a1a1a]">{boat.name}</h3>
              <Badge color="brand">{boat.size}</Badge>
            </div>
            <p className="text-sm font-semibold text-gray-500 mb-4">{boat.type}</p>
            <p className="text-gray-600 text-sm mb-4 flex-1">{boat.desc}</p>
            
            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-400 uppercase">Features</p>
              <div className="flex flex-wrap gap-2">
                {boat.features.map((f, i) => (
                  <span key={i} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="mt-4 bg-yellow-50 p-3 rounded border border-yellow-100">
              <div className="flex items-center space-x-2 mb-2">
                <Clock size={16} className="text-[#ffb519]" />
                <span className="text-xs font-bold uppercase text-yellow-800">Private Rental</span>
              </div>
              
              <div className="flex flex-col space-y-1 pl-6">
                <div className="flex justify-between text-sm">
                  <span className="text-[#1a1a1a] font-bold">${boat.hourlyRate.toFixed(2)} / hr</span>
                  <span className="text-gray-500 text-xs">(Min {boat.minHours} hrs)</span>
                </div>
                <div className="text-xs text-gray-600">
                  <span className="block">Base price covers up to <strong>{boat.basePax} Guests</strong>.</span>
                  <span className="block text-red-500 font-semibold">
                    +${boat.extraPaxPrice} per extra guest
                  </span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-sm text-gray-500">Max Capacity</span>
              <span className="font-bold text-[#1a1a1a]">{boat.capacity}</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

// --- MODULE 5: DESTINATIONS ---
const DestinationsModule = () => (
  <div className="space-y-6 animate-fade-in">
    <SectionHeader title="Destination Knowledge" subtitle="What to tell the guest before they board." />

    <div className="grid gap-6">
      {DESTINATIONS.map((dest, idx) => (
        <Card key={idx} className="hover:border-[#ffb519] transition-colors">
          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-bold text-[#1a1a1a]">{dest.name}</h3>
                  <Badge color="dark">{dest.tag}</Badge>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed italic border-l-2 border-[#ffb519] pl-3">
                  "{dest.desc}"
                </p>
                
                {/* Talking Point */}
                <div className="mb-6 bg-yellow-50 p-3 rounded-lg border border-yellow-100">
                  <p className="text-xs font-bold text-yellow-800 uppercase mb-1 flex items-center">
                    <Info size={14} className="mr-1"/> Key Talking Point
                  </p>
                  <p className="text-sm text-yellow-900">{dest.talkingPoint}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {/* Fauna Section */}
                  <div>
                    <h4 className="text-sm font-bold text-[#1a1a1a] uppercase mb-2 flex items-center">
                      <Binoculars size={16} className="mr-2 text-[#ffb519]" /> Fauna (Wildlife)
                    </h4>
                    <ul className="space-y-3">
                      {dest.fauna.map((animal, i) => (
                        <li key={i} className="text-sm bg-gray-50 p-2 rounded">
                          <span className="block font-bold text-[#1a1a1a]">{animal.name}</span>
                          <span className="text-gray-500 text-xs">{animal.detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Flora & Highlights Section */}
                  <div>
                    <h4 className="text-sm font-bold text-[#1a1a1a] uppercase mb-2 flex items-center">
                      <Leaf size={16} className="mr-2 text-emerald-600" /> Flora & Landscape
                    </h4>
                    <p className="text-sm text-gray-600 mb-4">{dest.flora}</p>
                    
                    <h4 className="text-sm font-bold text-[#1a1a1a] uppercase mb-2 flex items-center">
                      <Waves size={16} className="mr-2 text-blue-500" /> Highlights
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {dest.highlights.map((act, i) => (
                        <span key={i} className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {act}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);