import React, { useState } from "react";
import { Boat, CommissionTier, SalesSource } from "../../data/pangeaData";

export interface ChartRateItem {
  id: string;
  name: string;
  rack: number;
  net?: number;
}

// 1. Responsive Pricing Breakdown Bar Chart (Rack vs Net vs Commission)
export const PricingComparisonChart: React.FC<{
  products: ChartRateItem[];
  discountRate: number;
  useExplicitNet?: boolean;
  tierLabel: string;
}> = ({ products, discountRate, useExplicitNet = false, tierLabel }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (products.length === 0) {
    return (
      <div className="p-8 text-center text-base text-neutral-600 border border-dashed border-neutral-300 rounded-xl">
        No products match the active filter to visualize.
      </div>
    );
  }

  const displayed = products.slice(0, 12);
  const maxRack = Math.max(...displayed.map((p) => p.rack), 100);
  const hoveredItem = displayed.find((p) => p.id === hoveredId) ?? displayed[0];
  const hoveredNet =
    useExplicitNet && hoveredItem.net !== undefined
      ? hoveredItem.net
      : hoveredItem.rack * (1 - discountRate);
  const hoveredComm = Math.max(0, hoveredItem.rack - hoveredNet);
  const hoveredPct = hoveredItem.rack > 0 ? Math.round((hoveredComm / hoveredItem.rack) * 100) : 0;

  return (
    <div className="bg-white border border-neutral-300 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-neutral-200">
        <div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">
            Rate Breakdown · {tierLabel}
          </h3>
          <p className="text-sm text-neutral-600 mt-0.5">
            Hover or tap any product bar to inspect Pangea Net Rate vs. Partner Commission.
          </p>
        </div>

        {/* Live Inspector */}
        <div className="flex flex-wrap items-center gap-5 bg-neutral-50 border border-neutral-300 rounded-lg px-4 py-3">
          <div>
            <span className="block text-xs text-neutral-600">Inspected Product</span>
            <span className="text-sm font-bold text-[#1a1a1a]">{hoveredItem.name}</span>
          </div>
          <div className="h-7 w-px bg-neutral-300 hidden sm:block" aria-hidden="true" />
          <div>
            <span className="block text-xs text-neutral-600">Rack</span>
            <span className="text-sm font-mono font-bold text-[#1a1a1a] tabular-nums">
              ${hoveredItem.rack.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-neutral-600">Net to Pangea</span>
            <span className="text-sm font-mono font-bold text-[#1a1a1a] tabular-nums">
              ${hoveredNet.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="block text-xs text-neutral-600">
              Commission ({hoveredPct}%)
            </span>
            <span className="text-sm font-mono font-extrabold text-[#9c6600] tabular-nums">
              ${hoveredComm.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Stacked Horizontal Proportional Bars */}
      <div className="mt-5 space-y-3">
        {displayed.map((item) => {
          const net =
            useExplicitNet && item.net !== undefined
              ? item.net
              : item.rack * (1 - discountRate);
          const comm = Math.max(0, item.rack - net);
          const totalWidthPct = Math.max((item.rack / maxRack) * 100, 8);
          const netPortionPct = item.rack > 0 ? (net / item.rack) * 100 : 100;
          const commPortionPct = item.rack > 0 ? (comm / item.rack) * 100 : 0;
          const isActive = hoveredId === item.id;

          return (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onClick={() => setHoveredId(item.id)}
              className={`group grid grid-cols-1 sm:grid-cols-12 items-center gap-2 sm:gap-4 px-2.5 py-2 rounded-lg cursor-pointer transition-colors duration-150 ${
                isActive ? "bg-neutral-100" : "hover:bg-neutral-50"
              }`}
            >
              <div className="sm:col-span-4 flex items-center justify-between sm:justify-start gap-2 min-w-0">
                <span className="text-sm font-semibold text-[#1a1a1a] truncate">
                  {item.name}
                </span>
                <span className="text-xs text-neutral-600 shrink-0 sm:hidden font-mono tabular-nums">
                  ${item.rack.toFixed(0)}
                </span>
              </div>

              <div className="sm:col-span-6 flex items-center">
                <div
                  className="h-6 rounded-md overflow-hidden flex transition-all duration-300"
                  style={{ width: `${totalWidthPct}%` }}
                >
                  <div
                    className="h-full bg-[#1a1a1a] transition-all duration-300"
                    style={{ width: `${netPortionPct}%` }}
                    title={`Net Rate: $${net.toFixed(2)}`}
                  />
                  {commPortionPct > 0 && (
                    <div
                      className="h-full bg-[#ffb519] transition-all duration-300"
                      style={{ width: `${commPortionPct}%` }}
                      title={`Commission: $${comm.toFixed(2)}`}
                    />
                  )}
                </div>
              </div>

              <div className="hidden sm:flex sm:col-span-2 items-center justify-end gap-2 font-mono text-sm tabular-nums">
                <span className="font-bold text-[#1a1a1a]">${net.toFixed(0)}</span>
                <span className="text-neutral-400">/</span>
                <span className="text-[#9c6600] font-bold">${item.rack.toFixed(0)}</span>
              </div>
            </div>
          );
        })}
      </div>

      {products.length > 12 && (
        <p className="text-xs text-neutral-600 mt-3">
          Showing top 12 of {products.length} filtered items in chart. All {products.length} items appear in the table below.
        </p>
      )}

      {/* Legend */}
      <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-wrap items-center gap-6 text-sm text-neutral-700 font-medium">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-sm bg-[#1a1a1a] inline-block" aria-hidden="true" />
          <span>Net Rate (Pangea Receives)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-sm bg-[#ffb519] inline-block" aria-hidden="true" />
          <span>Partner Commission</span>
        </div>
      </div>
    </div>
  );
};

// 2. Commission Tier Stepped Chart
export const CommissionTierChart: React.FC<{
  tiers: CommissionTier[];
  currentSales: number;
  activeTierId: string;
}> = ({ tiers, currentSales, activeTierId }) => {
  const heights = [18, 34, 50, 66, 82, 100];

  return (
    <div className="bg-white border border-neutral-300 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
        <div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">
            Bi-Weekly Commission Ladder
          </h3>
          <p className="text-sm text-neutral-600">
            Active sales of{" "}
            <span className="font-mono font-bold text-[#1a1a1a] tabular-nums">
              ${currentSales.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>{" "}
            mapped across commission brackets
          </p>
        </div>
        <div className="text-sm text-neutral-700 font-mono font-semibold tabular-nums">
          Max Standard: 20% · Bonus at $15k+
        </div>
      </div>

      <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-48 pt-4">
        {tiers.map((tier, idx) => {
          const isCurrent = tier.id === activeTierId;
          const isPassed = currentSales >= tier.min && !isCurrent;

          return (
            <div key={tier.id} className="flex flex-col items-center h-full justify-end">
              <span
                className={`text-sm font-mono font-bold mb-1.5 tabular-nums ${
                  isCurrent ? "text-[#1a1a1a]" : "text-neutral-600"
                }`}
              >
                {tier.percentLabel}
              </span>
              <div className="w-full flex items-end justify-center flex-1">
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 border ${
                    isCurrent
                      ? "bg-[#ffb519] border-[#d99300] shadow-sm"
                      : isPassed
                      ? "bg-[#1a1a1a] border-[#1a1a1a]"
                      : "bg-neutral-100 border-neutral-300"
                  }`}
                  style={{ height: `${heights[idx]}%` }}
                  aria-label={`${tier.range}: ${tier.percentLabel}`}
                />
              </div>
              <div className="mt-2.5 text-center w-full">
                <p
                  className={`text-xs sm:text-sm font-mono truncate tabular-nums ${
                    isCurrent ? "font-bold text-[#1a1a1a]" : "text-neutral-600"
                  }`}
                >
                  ${(tier.min / 1000).toFixed(0)}k{tier.max ? "" : "+"}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-neutral-200 flex flex-wrap items-center gap-6 text-sm text-neutral-700 font-medium">
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-sm bg-[#ffb519] inline-block" aria-hidden="true" />
          <span>Current Active Bracket</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-sm bg-[#1a1a1a] inline-block" aria-hidden="true" />
          <span>Unlocked Brackets</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3.5 h-3.5 rounded-sm bg-neutral-200 inline-block" aria-hidden="true" />
          <span>Upcoming Targets</span>
        </div>
      </div>
    </div>
  );
};

// 3. Fleet Capacity & Hourly Rate Visualizer
export const FleetCapacityChart: React.FC<{
  boats: Boat[];
  selectedBoatId: string;
  onSelectBoat: (id: string) => void;
}> = ({ boats, selectedBoatId, onSelectBoat }) => {
  const maxRate = Math.max(...boats.map((b) => b.hourlyRate));
  const maxPax = Math.max(...boats.map((b) => b.maxPax));

  return (
    <div className="bg-white border border-neutral-300 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-neutral-200">
        <div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">
            Fleet Hourly Rate vs. Passenger Capacity
          </h3>
          <p className="text-sm text-neutral-600">
            Click any vessel row to load it into the Charter Estimator.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-neutral-700 font-medium">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#1a1a1a]" aria-hidden="true" />
            Rate ($/hr)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#ffb519]" aria-hidden="true" />
            Max Pax
          </span>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        {boats.map((boat) => {
          const ratePct = (boat.hourlyRate / maxRate) * 100;
          const paxPct = (boat.maxPax / maxPax) * 100;
          const isSelected = boat.id === selectedBoatId;

          return (
            <button
              key={boat.id}
              type="button"
              onClick={() => onSelectBoat(boat.id)}
              className={`w-full text-left p-3 rounded-lg border transition-colors duration-150 ${
                isSelected
                  ? "border-[#ffb519] bg-[#ffb519]/10"
                  : "border-transparent hover:bg-neutral-50"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-[#1a1a1a]">{boat.name}</span>
                  <span className="text-sm text-neutral-400">·</span>
                  <span className="text-sm text-neutral-600">{boat.size}</span>
                </div>
                <div className="flex items-center gap-3 font-mono text-sm tabular-nums">
                  <span className="font-bold text-[#1a1a1a]">${boat.hourlyRate.toFixed(0)}/hr</span>
                  <span className="text-neutral-600">{boat.maxPax} pax</span>
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#1a1a1a] rounded-full transition-all duration-300"
                    style={{ width: `${ratePct}%` }}
                  />
                </div>
                <div className="h-2.5 bg-neutral-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#ffb519] rounded-full transition-all duration-300"
                    style={{ width: `${paxPct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// 4. Private Boat Sizing & Capacity Simulator
export const BoatActivationVisualizer: React.FC = () => {
  const [paxCount, setPaxCount] = useState(6);

  const getRecommendation = (pax: number) => {
    if (pax <= 6) {
      return {
        status: "Standard Base Charter (1–6 Pax)",
        boat: "La Veronica (32 ft) · Optional Pantera (4 max, Fishing)",
        note: "Fits within the 6-pax Base Rate on La Veronica ($941.60 4h / $1,412.40 6h / $1,880 8h) or all 6-pax Base Day & Half-Day packages.",
        tierIndex: 0,
      };
    }
    if (pax <= 10) {
      return {
        status: "Mid Base / Clear Boat Ready (7–10 Pax)",
        boat: "La Veronica (Max 10) · Clear Boat (Base 8, Max 10)",
        note: "Guests 7–10 apply the Extra Pax rate on 6-pax charters, or fit inside the Clear Boat's 8-pax base rate ($535–$642).",
        tierIndex: 1,
      };
    }
    if (pax <= 12) {
      return {
        status: "Step-Up Cruiser (11–12 Pax)",
        boat: "Sofia Anya (34 ft)",
        note: "34 ft cruiser for up to 12 guests with bathroom, sound system & internet (Base 6 pax + extra guests).",
        tierIndex: 2,
      };
    }
    if (pax <= 14) {
      return {
        status: "Extended Cruiser (13–14 Pax)",
        boat: "La Beatriz (39 ft)",
        note: "39 ft coastal cruiser built for 13–14 guests on full-day routes (Base 6 pax + extra guests).",
        tierIndex: 3,
      };
    }
    return {
      status: "Large Group / Flagship (15–40 Pax)",
      boat: "Nana del Mar (Comfy) or Emilia del Mar (Party) · 46 ft",
      note: "Flagship 40-pax capacity activated. Nana for families/elders; Emilia for party groups (Base Rate covers up to 10 pax + $120/extra).",
      tierIndex: 4,
    };
  };

  const rec = getRecommendation(paxCount);

  const brackets = [
    { label: "1–6 Pax", sub: "La Veronica (Base 6)", active: rec.tierIndex === 0 },
    { label: "7–10 Pax", sub: "Veronica / Clear Boat", active: rec.tierIndex === 1 },
    { label: "11–12 Pax", sub: "Sofia Anya", active: rec.tierIndex === 2 },
    { label: "13–14 Pax", sub: "La Beatriz", active: rec.tierIndex === 3 },
    { label: "15–40 Pax", sub: "Nana / Emilia", active: rec.tierIndex === 4 },
  ];

  return (
    <div className="bg-white border border-neutral-300 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">
            Interactive Boat Sizing Simulator
          </h3>
          <p className="text-sm text-neutral-600">
            Adjust group size to select the optimal private hull and Base Rate tier.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-neutral-50 border border-neutral-300 rounded-lg px-4 py-2.5">
          <span className="text-sm font-medium text-neutral-600">Passengers</span>
          <span className="text-2xl font-extrabold font-mono text-[#1a1a1a] tabular-nums">{paxCount}</span>
        </div>
      </div>

      <input
        type="range"
        min={1}
        max={40}
        value={paxCount}
        onChange={(e) => setPaxCount(Number(e.target.value))}
        aria-label="Passenger count for boat sizing"
        className="w-full accent-[#ffb519] cursor-pointer h-2.5 bg-neutral-200 rounded-lg"
      />

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mt-5">
        {brackets.map((b) => (
          <div
            key={b.label}
            className={`p-3 rounded-lg border text-center transition-colors duration-150 ${
              b.active
                ? "bg-[#ffb519] border-[#d99300] text-[#1a1a1a]"
                : "bg-neutral-50 border-neutral-300 text-neutral-600"
            }`}
          >
            <p className="text-sm font-mono font-bold tabular-nums">{b.label}</p>
            <p className={`text-xs mt-0.5 ${b.active ? "font-bold text-[#1a1a1a]" : "text-neutral-600"}`}>
              {b.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 p-4 rounded-xl bg-[#1a1a1a] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#ffb519]">{rec.status}</p>
          <p className="text-lg font-bold mt-0.5">{rec.boat}</p>
          <p className="text-sm text-neutral-200 mt-1">{rec.note}</p>
        </div>
      </div>
    </div>
  );
};

// 5. Sales Source Distribution Bar
export const SourceDistributionBar: React.FC<{
  entries: { source: SalesSource; amount: number }[];
}> = ({ entries }) => {
  const total = entries.reduce((sum, e) => sum + e.amount, 0);
  const bySource = entries.reduce<Record<string, number>>((acc, e) => {
    acc[e.source] = (acc[e.source] || 0) + e.amount;
    return acc;
  }, {});

  const colors: Record<SalesSource, string> = {
    WhatsApp: "#16a34a",
    Website: "#1a1a1a",
    Email: "#2563eb",
    Ads: "#ffb519",
    "Front Desk": "#737373",
  };

  const sources = Object.entries(bySource) as [SalesSource, number][];

  if (total <= 0) {
    return (
      <p className="text-sm text-neutral-600 py-2">
        Add sales entries below to visualize channel revenue distribution.
      </p>
    );
  }

  return (
    <div>
      <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-neutral-100">
        {sources.map(([src, amt]) => (
          <div
            key={src}
            style={{ width: `${(amt / total) * 100}%`, backgroundColor: colors[src] }}
            title={`${src}: $${amt.toFixed(2)}`}
            className="h-full transition-all duration-300"
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3">
        {sources.map(([src, amt]) => (
          <div key={src} className="flex items-center gap-2 text-sm">
            <span
              className="w-3 h-3 rounded-sm inline-block"
              style={{ backgroundColor: colors[src] }}
              aria-hidden="true"
            />
            <span className="font-semibold text-[#1a1a1a]">{src}</span>
            <span className="font-mono text-neutral-600 tabular-nums">
              ${amt.toFixed(0)} ({Math.round((amt / total) * 100)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
