import React, { useMemo, useState } from "react";
import { Binoculars, Calendar, Compass, ExternalLink, Feather, History, Search } from "lucide-react";
import { EXTERNAL_TOOLS, SALES_PITCHES, SalesPitch } from "../data/pangeaData";
import { SectionHeader, Surface } from "../components/ui/Primitives";
import { BoatActivationVisualizer } from "../components/charts/DataVisualizations";

type CategoryTab = "All" | SalesPitch["category"];

export const SalesPlaybookModule: React.FC = () => {
  const [categoryFilter, setCategoryFilter] = useState<CategoryTab>("All");
  const [search, setSearch] = useState("");

  const filteredPitches = useMemo(() => {
    const q = search.trim().toLowerCase();
    return SALES_PITCHES.filter((p) => {
      const catOk = categoryFilter === "All" || p.category === categoryFilter;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.stops.toLowerCase().includes(q) ||
        p.wildlife.toLowerCase().includes(q) ||
        p.narrative.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [categoryFilter, search]);

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Sales Playbook"
        subtitle="Don't just sell a ticket — sell the story, history, and ecology of Bocas del Toro."
        rightSlot={
          <a
            href={EXTERNAL_TOOLS.bioCalendar.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ffb519] text-[#1a1a1a] text-sm font-bold hover:bg-[#f0a70c] transition-colors whitespace-nowrap shrink-0"
          >
            <Calendar className="w-4 h-4" />
            Open Bio Calendar
            <ExternalLink className="w-4 h-4" />
          </a>
        }
      />

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-300 w-fit">
          {(["All", "Day Trip", "Trails & Culture", "Clear Boat", "Fishing"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === cat
                  ? "bg-[#1a1a1a] text-white"
                  : "text-neutral-700 hover:text-[#1a1a1a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search stops, trails, or wildlife..."
            className="w-full pl-9 pr-3 py-2.5 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
          />
        </div>
      </div>

      {/* Day Trip Narratives */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
          <Feather className="w-5 h-5 text-[#ffb519]" />
          Experience Narratives ({filteredPitches.length})
        </h3>
        <div className="grid md:grid-cols-2 gap-5">
          {filteredPitches.map((pitch) => (
            <Surface key={pitch.id} className="p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-sm text-neutral-600 mb-1.5">
                  <span className="font-bold text-[#1a1a1a]">{pitch.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-xs sm:text-sm">{pitch.stops}</span>
                </div>
                <h4 className="text-xl font-bold text-[#1a1a1a]">{pitch.title}</h4>
                <p className="text-base font-semibold text-[#9c6600] mt-1 italic">"{pitch.hook}"</p>

                <div className="mt-4 space-y-3">
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a] mb-1">The Story</p>
                    <p className="text-base text-neutral-700 leading-relaxed">{pitch.narrative}</p>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a1a1a] mb-1 flex items-center gap-1.5">
                      <History className="w-4 h-4 text-neutral-600" />
                      Eco & History Context
                    </p>
                    <p className="text-sm text-neutral-700 leading-relaxed">{pitch.ecoHistory}</p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-200 flex items-center justify-between gap-3">
                <div className="flex items-start gap-2 text-sm text-emerald-950">
                  <Binoculars className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
                  <span>
                    <strong>Wildlife:</strong> {pitch.wildlife}
                  </span>
                </div>
                {pitch.id === "clear-bio" && (
                  <a
                    href={EXTERNAL_TOOLS.bioCalendar.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#ffb519] text-[#1a1a1a] text-xs font-bold hover:bg-[#f0a70c] whitespace-nowrap shrink-0"
                  >
                    Bio Calendar
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </Surface>
          ))}
        </div>
      </div>

      {/* Boat Rental Strategy */}
      <div className="bg-[#1a1a1a] text-white rounded-2xl p-6 sm:p-8 border border-neutral-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-lg bg-[#ffb519] text-[#1a1a1a] flex items-center justify-center shrink-0">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold">Boat Rental Strategy</h3>
            <p className="text-neutral-300 text-base">
              Don't just sell a boat — sell the freedom of time.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800">
            <p className="text-sm font-bold text-[#ffb519] mb-2">01. The Interview</p>
            <p className="text-base text-neutral-200 leading-relaxed">
              Ask before you quote: <em>"What are you dreaming of seeing? Do you want to swim with starfish, see sloths, or relax on the water?"</em>
            </p>
          </div>
          <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800">
            <p className="text-sm font-bold text-[#ffb519] mb-2">02. The Reality Check</p>
            <p className="text-base text-neutral-200 leading-relaxed">
              Match their route to rental hours. <strong className="text-white">4 Hours:</strong> Starfish Beach & Bird Island or Dolphin Bay & Coral Cay. <strong className="text-white">6+ Hours:</strong> Unlock Cayo Zapatilla.
            </p>
          </div>
          <div className="p-5 rounded-xl bg-neutral-900 border border-neutral-800">
            <p className="text-sm font-bold text-[#ffb519] mb-2">03. The Close</p>
            <p className="text-base text-neutral-200 leading-relaxed">
              Reinforce private value: <em>"With a private rental, you control the playlist, the cooler, and the clock. If you love a spot, we stay."</em>
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Boat Activation */}
      <BoatActivationVisualizer />
    </div>
  );
};
