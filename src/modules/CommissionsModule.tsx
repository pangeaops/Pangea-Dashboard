import React, { useEffect, useMemo, useState } from "react";
import { Info, Plus, Trash2 } from "lucide-react";
import {
  COMMISSION_TIERS,
  SALES_SOURCES,
  SalesSource,
} from "../data/pangeaData";
import { KpiTile, SectionHeader, Surface } from "../components/ui/Primitives";
import {
  CommissionTierChart,
  SourceDistributionBar,
} from "../components/charts/DataVisualizations";

interface SaleEntry {
  id: string;
  orderNumber: string;
  clientName: string;
  amount: number;
  source: SalesSource;
  createdAt: string;
}

const LOG_STORAGE_KEY = "pangea_cx_sales_log_v1";

const DEFAULT_ENTRIES: SaleEntry[] = [
  {
    id: "seed-1",
    orderNumber: "PG-2041",
    clientName: "M. Vance (4 Pax)",
    amount: 1016,
    source: "WhatsApp",
    createdAt: "Today",
  },
  {
    id: "seed-2",
    orderNumber: "PG-2044",
    clientName: "Hotel Bahia Group",
    amount: 1819,
    source: "Email",
    createdAt: "Today",
  },
  {
    id: "seed-3",
    orderNumber: "PG-2049",
    clientName: "R. Morales Private",
    amount: 1605,
    source: "Front Desk",
    createdAt: "Yesterday",
  },
];

export const CommissionsModule: React.FC = () => {
  const [entries, setEntries] = useState<SaleEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LOG_STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_ENTRIES;
    } catch {
      return DEFAULT_ENTRIES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOG_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage errors
    }
  }, [entries]);

  const loggedTotal = useMemo(
    () => entries.reduce((sum, item) => sum + item.amount, 0),
    [entries]
  );

  const [useLoggedTotal, setUseLoggedTotal] = useState(true);
  const [simulatedSales, setSimulatedSales] = useState<number>(6800);
  const [unapprovedDiscount, setUnapprovedDiscount] = useState<number>(0);

  const activeSales = useLoggedTotal ? loggedTotal : simulatedSales;

  const activeTier =
    COMMISSION_TIERS.find(
      (t) => activeSales >= t.min && (t.max === null || activeSales <= t.max)
    ) ?? COMMISSION_TIERS[0];

  const nextTier = COMMISSION_TIERS.find((t) => t.min > activeSales) ?? null;
  const amountToNext = nextTier ? Math.max(0, nextTier.min - activeSales) : 0;

  const grossCommission = activeSales * activeTier.rate;
  const netPayout = Math.max(0, grossCommission - unapprovedDiscount);

  const [orderNumber, setOrderNumber] = useState("");
  const [clientName, setClientName] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [source, setSource] = useState<SalesSource>("WhatsApp");
  const [formError, setFormError] = useState<string | null>(null);

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amountInput);
    if (!orderNumber.trim() || !clientName.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setFormError("Please enter a valid Order #, Client Name, and positive Rack amount.");
      return;
    }
    setFormError(null);
    const newEntry: SaleEntry = {
      id: `${Date.now()}`,
      orderNumber: orderNumber.trim(),
      clientName: clientName.trim(),
      amount: parsedAmount,
      source,
      createdAt: "Just now",
    };
    setEntries((prev) => [newEntry, ...prev]);
    setOrderNumber("");
    setClientName("");
    setAmountInput("");
    setUseLoggedTotal(true);
  };

  const handleRemoveEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title="CX Agent Commissions"
        subtitle="Bi-weekly sales target tracker, commission simulator, and mandatory monthly sales log."
      />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-neutral-50 border border-neutral-300">
        <div className="flex items-center gap-1 p-1 bg-white rounded-lg border border-neutral-300 w-fit">
          <button
            type="button"
            onClick={() => setUseLoggedTotal(true)}
            className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              useLoggedTotal
                ? "bg-[#1a1a1a] text-white"
                : "text-neutral-700 hover:text-[#1a1a1a]"
            }`}
          >
            Use Sales Log (${loggedTotal.toLocaleString("en-US", { maximumFractionDigits: 0 })})
          </button>
          <button
            type="button"
            onClick={() => setUseLoggedTotal(false)}
            className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              !useLoggedTotal
                ? "bg-[#1a1a1a] text-white"
                : "text-neutral-700 hover:text-[#1a1a1a]"
            }`}
          >
            Target Simulator
          </button>
        </div>

        {!useLoggedTotal && (
          <div className="flex items-center gap-4 flex-1 max-w-md">
            <input
              type="range"
              min={0}
              max={18000}
              step={250}
              value={simulatedSales}
              onChange={(e) => setSimulatedSales(Number(e.target.value))}
              aria-label="Simulated bi-weekly sales volume"
              className="w-full accent-[#ffb519] cursor-pointer"
            />
            <span className="text-base font-mono font-bold text-[#1a1a1a] tabular-nums shrink-0">
              ${simulatedSales.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiTile
          label="Active Bi-Weekly Volume"
          value={`$${activeSales.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          note="Calculated on Rack Pricing (excl. tax)"
        />
        <KpiTile
          label="Active Commission Tier"
          value={activeTier.percentLabel}
          note={`${activeTier.range} · ${activeTier.note}`}
          accent
        />
        <KpiTile
          label="Estimated Net Payout"
          value={`$${netPayout.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
          note={unapprovedDiscount > 0 ? `After -$${unapprovedDiscount.toFixed(0)} penalty` : "Subject to performance"}
        />
        <KpiTile
          label="Next Bracket Gap"
          value={nextTier ? `$${amountToNext.toLocaleString("en-US", { maximumFractionDigits: 0 })}` : "Max Tier"}
          note={nextTier ? `To unlock ${nextTier.percentLabel} (${nextTier.note})` : "Manager bonus threshold reached"}
        />
      </div>

      <CommissionTierChart
        tiers={COMMISSION_TIERS}
        currentSales={activeSales}
        activeTierId={activeTier.id}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {COMMISSION_TIERS.map((tier) => {
          const isCurrent = tier.id === activeTier.id;
          return (
            <div
              key={tier.id}
              className={`p-4 rounded-xl border text-center transition-colors ${
                isCurrent
                  ? "bg-[#ffb519] border-[#d99300] text-[#1a1a1a]"
                  : "bg-white border-neutral-300 text-[#1a1a1a]"
              }`}
            >
              <p className="text-xs font-mono font-bold opacity-90 tabular-nums">
                {tier.range}
              </p>
              <p className="text-2xl font-extrabold mt-1.5 tabular-nums">{tier.percentLabel}</p>
              <p className={`text-xs mt-1 ${isCurrent ? "font-bold" : "text-neutral-600"}`}>
                {tier.note}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <Surface className="lg:col-span-5 p-6 space-y-5">
          <div>
            <h3 className="text-lg font-bold text-[#1a1a1a]">Log Confirmed Sale</h3>
            <p className="text-sm text-neutral-600 mt-0.5">
              Mandatory for payout: No Log = No Commission.
            </p>
          </div>

          <form onSubmit={handleAddEntry} className="space-y-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Order #</label>
                <input
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="PG-2055"
                  className="w-full px-3 py-2 text-base font-mono bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-700 mb-1">Amount ($)</label>
                <input
                  type="number"
                  min={1}
                  step="0.01"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="406.00"
                  className="w-full px-3 py-2 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Client Name</label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Guest or Agency Name"
                className="w-full px-3 py-2 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-700 mb-1">Source</label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as SalesSource)}
                className="w-full px-3 py-2 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
              >
                {SALES_SOURCES.map((src) => (
                  <option key={src} value={src}>
                    {src}
                  </option>
                ))}
              </select>
            </div>

            {formError && (
              <p className="text-sm text-red-700 font-semibold">{formError}</p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#ffb519] text-[#1a1a1a] text-base font-bold hover:bg-[#f0a70c] transition-colors whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Add Sale to Log
            </button>
          </form>

          <div className="pt-4 border-t border-neutral-200">
            <p className="text-sm font-bold text-[#1a1a1a] mb-2">Channel Mix</p>
            <SourceDistributionBar entries={entries} />
          </div>
        </Surface>

        <Surface className="lg:col-span-7 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg font-bold text-[#1a1a1a]">Bi-Weekly Sales Log</h3>
                <p className="text-sm text-neutral-600">
                  {entries.length} logged reservations · Total{" "}
                  <span className="font-mono font-bold text-[#1a1a1a] tabular-nums">
                    ${loggedTotal.toFixed(2)}
                  </span>
                </p>
              </div>
            </div>

            {entries.length === 0 ? (
              <div className="py-10 text-center border border-dashed border-neutral-300 rounded-xl text-base text-neutral-600">
                No sales logged yet. Add your first confirmed booking on the left.
              </div>
            ) : (
              <div className="overflow-x-auto border border-neutral-300 rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-50 border-b border-neutral-300 text-sm font-bold text-[#1a1a1a]">
                      <th className="py-3 px-3">Order #</th>
                      <th className="py-3 px-3">Client</th>
                      <th className="py-3 px-3">Source</th>
                      <th className="py-3 px-3 text-right">Amount</th>
                      <th className="py-3 px-3 text-right">Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 text-sm sm:text-base">
                    {entries.map((entry) => (
                      <tr key={entry.id} className="hover:bg-neutral-50">
                        <td className="py-3 px-3 font-mono font-bold text-[#1a1a1a] tabular-nums">
                          {entry.orderNumber}
                        </td>
                        <td className="py-3 px-3 font-medium text-[#1a1a1a]">
                          {entry.clientName}
                        </td>
                        <td className="py-3 px-3 text-neutral-700">{entry.source}</td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-[#1a1a1a] tabular-nums">
                          ${entry.amount.toFixed(2)}
                        </td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleRemoveEntry(entry.id)}
                            className="p-1.5 text-neutral-500 hover:text-red-600 transition-colors"
                            aria-label={`Remove ${entry.orderNumber}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="p-4 rounded-xl bg-neutral-50 border border-neutral-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold text-[#1a1a1a]">
                Unapproved Discount Deduction Simulator ($)
              </p>
              <p className="text-sm text-neutral-600">
                Any unapproved discount is subtracted 1:1 from your commission payout.
              </p>
            </div>
            <input
              type="number"
              min={0}
              step={10}
              value={unapprovedDiscount}
              onChange={(e) => setUnapprovedDiscount(Math.max(0, Number(e.target.value) || 0))}
              className="w-36 px-3 py-2 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
            />
          </div>
        </Surface>
      </div>

      <Surface className="p-6 bg-neutral-50">
        <h4 className="text-base font-bold text-[#1a1a1a] flex items-center gap-2 mb-3">
          <Info className="w-5 h-5 text-[#ffb519]" />
          Rules of Engagement
        </h4>
        <ul className="list-disc list-inside space-y-2 text-base text-neutral-800">
          <li>
            Commission is calculated on <strong>RACK Pricing</strong> (excluding taxes) and is subject to overall performance.
          </li>
          <li>
            You must submit your monthly/bi-weekly Sales Log to receive payment. <strong>No log = No pay.</strong>
          </li>
          <li>
            <strong>Unauthorized Discounts:</strong> Offering a discount without Operations or CEO approval deducts the difference directly from your commission.
          </li>
          <li>Sales periods are bi-weekly; targets reset every two weeks.</li>
        </ul>
      </Surface>
    </div>
  );
};
