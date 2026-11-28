import React, { useMemo, useState } from "react";
import { Anchor, Calculator, Clock, Eye } from "lucide-react";
import { BOATS, Boat } from "../data/pangeaData";
import { KpiTile, SectionHeader, Surface } from "../components/ui/Primitives";
import { FleetCapacityChart } from "../components/charts/DataVisualizations";

type CapabilityFilter = "All" | Boat["capability"];

export const FleetModule: React.FC = () => {
  const [filter, setFilter] = useState<CapabilityFilter>("All");
  const [selectedBoatId, setSelectedBoatId] = useState<string>(BOATS[0].id);
  const [hours, setHours] = useState<number>(4);
  const [guests, setGuests] = useState<number>(6);

  const filteredBoats = useMemo(
    () => (filter === "All" ? BOATS : BOATS.filter((b) => b.capability === filter)),
    [filter]
  );

  const activeBoat = BOATS.find((b) => b.id === selectedBoatId) ?? BOATS[0];

  const handleSelectBoat = (id: string) => {
    setSelectedBoatId(id);
    const found = BOATS.find((b) => b.id === id);
    if (found) {
      setHours((prev) => Math.max(prev, found.minHours));
      setGuests((prev) => Math.min(prev, found.maxPax));
    }
  };

  const billableHours = Math.max(hours, activeBoat.minHours);
  const clampedGuests = Math.min(Math.max(1, guests), activeBoat.maxPax);
  const extraGuests = Math.max(0, clampedGuests - activeBoat.basePax);
  const baseCharterCost =
    billableHours === 4
      ? activeBoat.rate4h
      : billableHours === 6
      ? activeBoat.rate6h
      : billableHours === 8
      ? activeBoat.rate8h
      : activeBoat.hourlyRate * billableHours;
  const extraGuestCost = extraGuests * activeBoat.extraPaxPrice;
  const totalEstimate = baseCharterCost + extraGuestCost;
  const perPersonEstimate = totalEstimate / clampedGuests;

  return (
    <div className="space-y-8">
      <SectionHeader
        title="2027 Fleet & Charter Estimator"
        subtitle="Charter fleet, support boats, Clear Boat, and Pantera & Grizzly sportfishing hulls."
      />

      {/* Capability Filter */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-300 w-fit">
        {(["All", "Charters", "Events", "Support", "Fishing", "Clear Hull"] as const).map((cap) => (
          <button
            key={cap}
            type="button"
            onClick={() => setFilter(cap)}
            className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filter === cap
                ? "bg-[#1a1a1a] text-white"
                : "text-neutral-700 hover:text-[#1a1a1a]"
            }`}
          >
            {cap}
          </button>
        ))}
      </div>

      {/* Interactive Chart + Private Charter Estimator */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7">
          <FleetCapacityChart
            boats={BOATS}
            selectedBoatId={selectedBoatId}
            onSelectBoat={handleSelectBoat}
          />
        </div>

        <Surface className="lg:col-span-5 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calculator className="w-5 h-5 text-[#ffb519]" />
              <h3 className="text-lg font-bold text-[#1a1a1a]">
                Private Charter Estimator
              </h3>
            </div>
            <p className="text-sm text-neutral-600 mb-4">
              {activeBoat.name} ({activeBoat.size}) · Min {activeBoat.minHours} hrs · Base {activeBoat.basePax} pax
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">
                  Vessel
                </label>
                <select
                  value={activeBoat.id}
                  onChange={(e) => handleSelectBoat(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                >
                  {BOATS.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name} ({b.size}) — 4h ${b.rate4h.toFixed(0)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-neutral-700 mb-1">
                    Hours (Min {activeBoat.minHours}h)
                  </label>
                  <input
                    type="number"
                    min={activeBoat.minHours}
                    max={12}
                    value={billableHours}
                    onChange={(e) => setHours(Number(e.target.value) || activeBoat.minHours)}
                    className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-700 mb-1">
                    Guests (Max {activeBoat.maxPax})
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={activeBoat.maxPax}
                    value={clampedGuests}
                    onChange={(e) => setGuests(Number(e.target.value) || 1)}
                    className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-300 text-sm space-y-1.5">
              <div className="flex justify-between">
                <span className="text-neutral-700">
                  Base Charter ({billableHours}h)
                </span>
                <span className="font-mono font-bold text-[#1a1a1a] tabular-nums">
                  ${baseCharterCost.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-700">
                  Extra Guests ({extraGuests} × ${activeBoat.extraPaxPrice})
                </span>
                <span className="font-mono font-bold text-[#1a1a1a] tabular-nums">
                  ${extraGuestCost.toFixed(2)}
                </span>
              </div>
            </div>

            <KpiTile
              label="Total Estimated Charter"
              value={`$${totalEstimate.toFixed(2)}`}
              note={`$${perPersonEstimate.toFixed(2)} per guest (${clampedGuests} pax)`}
              accent
            />
          </div>
        </Surface>
      </div>

      {/* Fleet Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredBoats.map((boat) => {
          const isSelected = boat.id === selectedBoatId;
          return (
            <Surface
              key={boat.id}
              className={`p-6 flex flex-col justify-between transition-colors ${
                isSelected ? "border-[#ffb519] ring-1 ring-[#ffb519]" : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-neutral-200">
                  <div>
                    <p className="text-sm text-neutral-600 font-medium">
                      {boat.size} · {boat.capacity}
                    </p>
                    <h3 className="text-xl font-bold text-[#1a1a1a] mt-0.5">{boat.name}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 text-[#1a1a1a] flex items-center justify-center shrink-0">
                    {boat.name.includes("Clear") ? <Eye className="w-5 h-5" /> : <Anchor className="w-5 h-5" />}
                  </div>
                </div>

                <p className="text-sm font-bold text-[#9c6600] mt-3">{boat.type}</p>
                <p className="text-base text-neutral-700 mt-1.5 leading-relaxed">{boat.desc}</p>

                <p className="text-sm text-neutral-600 mt-3 leading-relaxed">
                  <strong className="text-[#1a1a1a]">Onboard:</strong> {boat.features.join(" · ")}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-neutral-200 space-y-3">
                <div className="grid grid-cols-3 gap-2 text-center bg-neutral-50 p-2.5 rounded-lg border border-neutral-200">
                  <div>
                    <span className="block text-xs text-neutral-600">4 hrs</span>
                    <span className="font-mono text-sm font-bold text-[#1a1a1a] tabular-nums">
                      ${boat.rate4h.toFixed(0)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-600">6 hrs</span>
                    <span className="font-mono text-sm font-bold text-[#1a1a1a] tabular-nums">
                      ${boat.rate6h.toFixed(0)}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-neutral-600">8 hrs</span>
                    <span className="font-mono text-sm font-bold text-[#1a1a1a] tabular-nums">
                      ${boat.rate8h.toFixed(0)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="inline-flex items-center gap-1.5 text-neutral-700">
                    <Clock className="w-4 h-4 text-[#ffb519]" />
                    Base {boat.basePax} pax · +${boat.extraPaxPrice}/extra
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelectBoat(boat.id)}
                    className={`px-3.5 py-2 rounded-md text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? "bg-[#1a1a1a] text-white"
                        : "bg-[#ffb519] text-[#1a1a1a] hover:bg-[#f0a70c]"
                    }`}
                  >
                    {isSelected ? "Loaded" : "Estimate"}
                  </button>
                </div>
              </div>
            </Surface>
          );
        })}
      </div>
    </div>
  );
};
