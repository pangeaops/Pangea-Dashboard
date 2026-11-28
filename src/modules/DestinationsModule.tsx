import React, { useMemo, useState } from "react";
import { Binoculars, Clock, Info, Leaf, Search, Waves } from "lucide-react";
import { DESTINATIONS, Destination } from "../data/pangeaData";
import { SectionHeader, Surface } from "../components/ui/Primitives";

type ZoneFilter = "All" | Destination["zone"];

const REWIND_HALF_DAY_ROUTES = [
  {
    name: "Zapatilla Tour",
    stops: "Hollywood Starfish + Crawl Cay",
    note: "Snorkeling, starfish shallows & calm reef channel",
  },
  {
    name: "Bocas Explorer",
    stops: "Starfish Beach + Bird Island",
    note: "Leeward lagoon swim & red-billed tropicbird cliffs",
  },
  {
    name: "Bocas Seafari",
    stops: "Sloths + Snorkeling + Red Frog",
    note: "Mangrove wildlife, coral reef & Bastimentos beach time",
  },
  {
    name: "Basti Town Tour",
    stops: "Old Bank + Snorkel Hospital Point + Red Frog",
    note: "Afro-Caribbean culture, calypso music, coral walls & beach",
  },
];

export const DestinationsModule: React.FC = () => {
  const [zone, setZone] = useState<ZoneFilter>("All");
  const [search, setSearch] = useState("");

  const zones: ZoneFilter[] = [
    "All",
    "National Park",
    "Calm Lagoon",
    "Remote Reserve",
    "Open Ocean",
    "Jungle & Surf",
    "Rainforest & Culture",
    "Wetlands & Sanctuary",
  ];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      const zoneOk = zone === "All" || d.zone === zone;
      const qOk =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.desc.toLowerCase().includes(q) ||
        d.highlights.some((h) => h.toLowerCase().includes(q)) ||
        d.fauna.some((f) => f.name.toLowerCase().includes(q) || f.detail.toLowerCase().includes(q));
      return zoneOk && qOk;
    });
  }, [zone, search]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Destination Knowledge & Half-Day Routes"
        subtitle="Ecosystems, rainforest preserves, wildlife rules, and the Rewind Bocas half-day route guide."
      />

      {/* Rewind Bocas Half-Day Quick Reference */}
      <Surface className="p-6 bg-neutral-50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-200 mb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#9c6600]">
              <Clock className="w-3.5 h-3.5" />
              Rewind Bocas · Half-Day Series
            </span>
            <h3 className="text-xl font-bold text-[#1a1a1a] mt-0.5">
              Fast & Convenient Half-Day Routes (9:00 AM – 2:00 PM)
            </h3>
          </div>
          <span className="font-mono text-sm font-bold text-[#1a1a1a] bg-[#ffb519] px-3 py-1.5 rounded-lg shrink-0">
            Base Rate $1,300 · Up to 6 Pax
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {REWIND_HALF_DAY_ROUTES.map((route) => (
            <div
              key={route.name}
              className="p-4 rounded-xl bg-white border border-neutral-300 flex flex-col justify-between gap-1.5"
            >
              <div>
                <h4 className="text-base font-extrabold text-[#1a1a1a]">{route.name}</h4>
                <p className="text-xs font-bold text-[#9c6600] mt-0.5">{route.stops}</p>
              </div>
              <p className="text-sm text-neutral-700 leading-snug mt-1">{route.note}</p>
            </div>
          ))}
        </div>
      </Surface>

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-300 w-fit">
          {zones.map((z) => (
            <button
              key={z}
              type="button"
              onClick={() => setZone(z)}
              className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                zone === z
                  ? "bg-[#1a1a1a] text-white"
                  : "text-neutral-700 hover:text-[#1a1a1a]"
              }`}
            >
              {z}
            </button>
          ))}
        </div>

        <div className="relative w-full xl:w-80 shrink-0">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search islands, trails, or species..."
            className="w-full pl-9 pr-3 py-2.5 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Surface className="p-10 text-center text-base text-neutral-600">
          No destinations match your filter.
        </Surface>
      ) : (
        <div className="space-y-5">
          {filtered.map((dest) => (
            <Surface key={dest.id} className="p-6">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-neutral-200">
                <div>
                  <div className="flex items-center gap-2 text-sm text-neutral-600 mb-1">
                    <span className="font-bold text-[#1a1a1a]">{dest.tag}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dest.zone}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1a1a]">{dest.name}</h3>
                </div>
                <div className="text-sm text-neutral-600 font-medium">
                  {dest.highlights.join(" · ")}
                </div>
              </div>

              <p className="text-base text-neutral-800 mt-4 leading-relaxed">{dest.desc}</p>

              <div className="mt-4 p-4 rounded-lg bg-[#ffb519]/15 border border-[#ffb519]/60">
                <p className="text-sm font-bold text-[#1a1a1a] flex items-center gap-1.5 mb-1">
                  <Info className="w-4 h-4 text-[#9c6600]" />
                  Key Talking Point & Rule
                </p>
                <p className="text-base text-[#1a1a1a] font-medium">{dest.talkingPoint}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-5">
                <div>
                  <h4 className="text-sm font-bold text-[#1a1a1a] flex items-center gap-1.5 mb-2.5">
                    <Binoculars className="w-4 h-4 text-[#ffb519]" />
                    Fauna (Wildlife)
                  </h4>
                  <ul className="space-y-2.5">
                    {dest.fauna.map((animal) => (
                      <li
                        key={animal.name}
                        className="p-3.5 rounded-lg bg-neutral-50 border border-neutral-200"
                      >
                        <span className="block text-base font-bold text-[#1a1a1a]">
                          {animal.name}
                        </span>
                        <span className="block text-sm text-neutral-700 mt-0.5 leading-relaxed">
                          {animal.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-bold text-[#1a1a1a] flex items-center gap-1.5 mb-2">
                      <Leaf className="w-4 h-4 text-emerald-700" />
                      Flora & Landscape
                    </h4>
                    <p className="text-base text-neutral-700 leading-relaxed">{dest.flora}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1a1a1a] flex items-center gap-1.5 mb-2">
                      <Waves className="w-4 h-4 text-blue-700" />
                      Guest Highlights
                    </h4>
                    <p className="text-base text-neutral-700">
                      {dest.highlights.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </Surface>
          ))}
        </div>
      )}
    </div>
  );
};
