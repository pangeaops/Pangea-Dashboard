import React, { useMemo, useState } from "react";
import { Calculator, ExternalLink, FileText, Search } from "lucide-react";
import {
  EXTERNAL_TOOLS,
  PRICING_DATA,
  PricingProduct,
  RATES_2027,
  RateCategory2027,
} from "../data/pangeaData";
import { KpiTile, SectionHeader, Surface } from "../components/ui/Primitives";
import { PricingComparisonChart } from "../components/charts/DataVisualizations";

type MatrixMode = "rates2027" | "tier15" | "tier20" | "groups";

const CATEGORIES_2027: ("All" | RateCategory2027)[] = [
  "All",
  "Boat Rentals",
  "Full Day & Escudo",
  "Half Day & Specials",
  "Romantic Cruises",
  "Bocas Trails",
  "Clear Boat",
  "Sportfishing",
  "VIP & Transfers",
];

export const PricingModule: React.FC = () => {
  const [mode, setMode] = useState<MatrixMode>("rates2027");
  const [cat2027, setCat2027] = useState<"All" | RateCategory2027>("All");
  const [search, setSearch] = useState("");
  const [calcId, setCalcId] = useState<string>(RATES_2027[0].id);
  const [calcQty, setCalcQty] = useState<number>(1);
  const [calcExtraPax, setCalcExtraPax] = useState<number>(0);

  const legacyProducts: PricingProduct[] = useMemo(
    () => [
      ...PRICING_DATA.shared,
      ...PRICING_DATA.privates,
      ...PRICING_DATA.rentals,
      ...PRICING_DATA.fishing,
    ],
    []
  );

  const filtered2027 = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RATES_2027.filter((item) => {
      const catOk = cat2027 === "All" || item.category === cat2027;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.notes.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cat2027, search]);

  const filteredLegacy = useMemo(() => {
    const q = search.trim().toLowerCase();
    return legacyProducts.filter(
      (item) =>
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [legacyProducts, search]);

  const active2027Item = RATES_2027.find((r) => r.id === calcId) ?? RATES_2027[0];
  const qty = Math.max(1, calcQty);
  const extraPaxTotal = (active2027Item.extraPax ?? 0) * Math.max(0, calcExtraPax);
  const calcTotalRack = active2027Item.rack * qty + extraPaxTotal;
  const calcTotalNet = active2027Item.net * qty + extraPaxTotal;
  const calcTotalComm = Math.max(0, calcTotalRack - calcTotalNet);

  return (
    <div className="space-y-8">
      <SectionHeader
        title="2027 Official Pricing & Partner Matrix"
        subtitle="Complete Rack & Net rates from the 2027 Rate Manual, plus Partner Tiers and Group Pricing."
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={EXTERNAL_TOOLS.quoteGenerator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ffb519] text-[#1a1a1a] text-sm font-bold hover:bg-[#f0a70c] transition-colors whitespace-nowrap shrink-0"
            >
              Open Quote Generator
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={EXTERNAL_TOOLS.ratesPdf2027.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1a1a1a] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-[#ffb519]" />
              2027 Rates PDF
            </a>
          </div>
        }
      />

      {/* Mode Switcher & Search */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-300 w-fit">
          {[
            { id: "rates2027", label: "2027 Full Rate Manual" },
            { id: "tier15", label: "Tier 1 · Standard 15%" },
            { id: "tier20", label: "Tier 2 · Key Partners 20%" },
            { id: "groups", label: "Groups · 8+ Pax" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as MatrixMode)}
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === tab.id
                  ? "bg-[#1a1a1a] text-white"
                  : "text-neutral-700 hover:text-[#1a1a1a]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {mode !== "groups" && (
          <div className="relative w-full xl:w-80">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tours, boats, trails, VIP..."
              className="w-full pl-9 pr-3 py-2.5 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
            />
          </div>
        )}
      </div>

      {/* Category Filter for 2027 Manual */}
      {mode === "rates2027" && (
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES_2027.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCat2027(cat)}
              className={`px-3.5 py-1.5 text-sm font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                cat2027 === cat
                  ? "bg-[#ffb519] border-[#ffb519] text-[#1a1a1a] font-bold"
                  : "bg-white border-neutral-300 text-neutral-700 hover:border-[#1a1a1a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {/* VIEW 1: 2027 OFFICIAL RATE MANUAL */}
      {mode === "rates2027" && (
        <>
          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-300 text-sm sm:text-base text-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <strong className="text-[#1a1a1a]">2027 Policy Highlights: </strong>
              Standard partner net is 15% off Rack, except <strong>Escudo de Veraguas (10% Commission ONLY)</strong> and VIP/Transfers (Flat Net). Click any row to load it into the Quote Calculator.
            </div>
            <span className="text-sm font-mono font-bold text-[#1a1a1a] shrink-0 tabular-nums">
              {filtered2027.length} Items
            </span>
          </div>

          <PricingComparisonChart
            products={filtered2027.map((r) => ({
              id: r.id,
              name: r.name,
              rack: r.rack,
              net: r.net,
            }))}
            discountRate={0.15}
            useExplicitNet
            tierLabel={`2027 Official Manual · ${cat2027}`}
          />

          <Surface className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-300 text-sm font-bold text-[#1a1a1a]">
                    <th className="py-3.5 px-4">Tour / Service</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Duration & Pax</th>
                    <th className="py-3.5 px-4 text-right">Rack Rate</th>
                    <th className="py-3.5 px-4 text-right">Net Rate</th>
                    <th className="py-3.5 px-4 text-right">Extra Pax</th>
                    <th className="py-3.5 px-4">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-base">
                  {filtered2027.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-10 text-center text-neutral-600">
                        No 2027 rates match "{search}".
                      </td>
                    </tr>
                  ) : (
                    filtered2027.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => setCalcId(item.id)}
                        className={`cursor-pointer transition-colors ${
                          calcId === item.id ? "bg-[#ffb519]/15" : "hover:bg-neutral-50"
                        }`}
                      >
                        <td className="py-3.5 px-4 font-bold text-[#1a1a1a]">{item.name}</td>
                        <td className="py-3.5 px-4 text-sm text-neutral-700">{item.category}</td>
                        <td className="py-3.5 px-4 text-sm text-neutral-700">
                          {item.duration} · {item.paxRule}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-[#1a1a1a] tabular-nums">
                          ${item.rack.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-[#1a1a1a] tabular-nums">
                          ${item.net.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-sm text-neutral-700 tabular-nums">
                          {item.extraPax ? `$${item.extraPax.toFixed(0)}` : "—"}
                        </td>
                        <td className="py-3.5 px-4 text-sm text-neutral-700">
                          {item.commissionCap10 ? (
                            <span className="font-bold text-red-700">{item.notes}</span>
                          ) : (
                            item.notes
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Surface>

          {/* 2027 Quick Quote Calculator */}
          <Surface className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-[#ffb519]" />
                <h3 className="text-xl font-bold text-[#1a1a1a]">2027 Quick Quote Calculator</h3>
              </div>
              <a
                href={EXTERNAL_TOOLS.quoteGenerator.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1a1a1a] underline decoration-[#ffb519] decoration-2 underline-offset-4 hover:text-[#9c6600] whitespace-nowrap shrink-0"
              >
                Create PDF Quote in Quote Generator
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-6">
                <label className="block text-sm font-semibold text-neutral-700 mb-1.5">
                  2027 Tour / Service
                </label>
                <select
                  value={calcId}
                  onChange={(e) => setCalcId(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                >
                  {RATES_2027.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name} — Rack ${r.rack.toFixed(2)} ({r.paxRule})
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm font-semibold text-neutral-700 mb-1.5">
                  Quantity (Units / Pax)
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={calcQty}
                  onChange={(e) => setCalcQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                />
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm font-semibold text-neutral-700 mb-1.5">
                  Extra Pax ({active2027Item.extraPax ? `$${active2027Item.extraPax}/pp` : "N/A"})
                </label>
                <input
                  type="number"
                  min={0}
                  max={30}
                  disabled={!active2027Item.extraPax}
                  value={active2027Item.extraPax ? calcExtraPax : 0}
                  onChange={(e) => setCalcExtraPax(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg disabled:bg-neutral-100 focus:outline-none focus:border-[#ffb519]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5">
              <KpiTile
                label="Total Rack (Direct Guest)"
                value={`$${calcTotalRack.toFixed(2)}`}
                note={extraPaxTotal > 0 ? `Includes +$${extraPaxTotal.toFixed(2)} extra pax` : active2027Item.paxRule}
              />
              <KpiTile
                label="Net to Pangea"
                value={`$${calcTotalNet.toFixed(2)}`}
                note={active2027Item.commissionCap10 ? "10% Escudo cap applied" : "Official 2027 Net Rate"}
                accent
              />
              <KpiTile
                label="Partner Commission"
                value={`$${calcTotalComm.toFixed(2)}`}
                note="Rack minus Net"
              />
            </div>
          </Surface>
        </>
      )}

      {/* VIEW 2 & 3: TIER 1 (15%) & TIER 2 (20%) */}
      {(mode === "tier15" || mode === "tier20") && (
        <>
          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-300 text-sm sm:text-base text-neutral-800">
            <strong>{mode === "tier15" ? "Tier 1 Standard Agencies (15%):" : "Tier 2 Key Partners (20%):"} </strong>
            {mode === "tier15"
              ? "Applies to small agencies, local hotels, hostels, and independent sellers."
              : "Specific contracts ONLY: Ogaya, EcoCircuitos, Panama Trails, PMA Group."}
          </div>

          <PricingComparisonChart
            products={filteredLegacy}
            discountRate={mode === "tier15" ? 0.15 : 0.2}
            tierLabel={mode === "tier15" ? "Standard Agencies (15%)" : "Key Partners (20%)"}
          />

          <Surface className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-300 text-sm font-bold text-[#1a1a1a]">
                    <th className="py-3.5 px-4">Product Name</th>
                    <th className="py-3.5 px-4">Category</th>
                    <th className="py-3.5 px-4">Details</th>
                    <th className="py-3.5 px-4 text-right">Rack Rate</th>
                    <th className="py-3.5 px-4 text-right">
                      Net Rate ({mode === "tier15" ? "15%" : "20%"})
                    </th>
                    <th className="py-3.5 px-4 text-right">Commission</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 text-base">
                  {filteredLegacy.map((item) => {
                    const disc = mode === "tier15" ? 0.15 : 0.2;
                    const net = item.rack * (1 - disc);
                    const comm = item.rack * disc;
                    return (
                      <tr key={item.id} className="hover:bg-neutral-50">
                        <td className="py-3.5 px-4 font-bold text-[#1a1a1a]">{item.name}</td>
                        <td className="py-3.5 px-4 text-sm text-neutral-700">{item.category}</td>
                        <td className="py-3.5 px-4 text-sm text-neutral-600">{item.details}</td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-[#1a1a1a] tabular-nums">
                          ${item.rack.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-[#1a1a1a] tabular-nums">
                          ${net.toFixed(2)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono font-bold text-[#9c6600] tabular-nums">
                          ${comm.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Surface>
        </>
      )}

      {/* VIEW 4: GROUPS 8+ PAX */}
      {mode === "groups" && (
        <Surface className="overflow-hidden">
          <div className="p-4 bg-neutral-50 border-b border-neutral-300 text-sm sm:text-base text-neutral-800">
            <strong>Group Rates (8+ Pax):</strong> Wholesalers & Direct Large Groups. Includes snacks & drinks; lunch excluded.
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-300 text-sm font-bold text-[#1a1a1a]">
                  <th className="py-3.5 px-4">Tour Name</th>
                  <th className="py-3.5 px-4 text-right">Standard Rack</th>
                  <th className="py-3.5 px-4 text-right">Group Rate (Direct)</th>
                  <th className="py-3.5 px-4 text-right">Group Net (Partner)</th>
                  <th className="py-3.5 px-4 text-right">Direct Savings / Pax</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-base">
                {PRICING_DATA.groups.map((item) => {
                  const savings = item.rack - item.groupRate;
                  return (
                    <tr key={item.id} className="hover:bg-neutral-50">
                      <td className="py-3.5 px-4 font-bold text-[#1a1a1a]">{item.name}</td>
                      <td className="py-3.5 px-4 text-right font-mono text-neutral-500 line-through tabular-nums">
                        ${item.rack.toFixed(2)}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-[#1a1a1a] tabular-nums">
                        ${item.groupRate.toFixed(2)} /pp
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-emerald-700 tabular-nums">
                        ${item.partnerNet.toFixed(2)} /pp
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-[#9c6600] tabular-nums">
                        -${savings.toFixed(2)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Surface>
      )}
    </div>
  );
};
