import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  Calendar,
  Check,
  Clock,
  Copy,
  CreditCard,
  DollarSign,
  ExternalLink,
  FileText,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldAlert,
  Smartphone,
  Thermometer,
  Users,
} from "lucide-react";
import {
  COMPANY_PAYMENT_INFO,
  EOD_PROTOCOL_ITEMS,
  EXTERNAL_TOOLS,
  SALES_SOURCES,
  WEEKLY_AUDIT_ITEMS,
} from "../data/pangeaData";
import { KpiTile, Surface } from "../components/ui/Primitives";
import { BoatActivationVisualizer } from "../components/charts/DataVisualizations";

export type NavTabId =
  | "welcome"
  | "pricing"
  | "templates"
  | "sales"
  | "commissions"
  | "fleet"
  | "destinations"
  | "resources"
  | "tourism101";

const STORAGE_KEY = "pangea_daily_checklist_v1";

export const OperationsHome: React.FC<{
  onNavigate: (tab: NavTabId) => void;
}> = ({ onNavigate }) => {
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedIds]);

  const toggleItem = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedIds({});
  };

  const eodDone = EOD_PROTOCOL_ITEMS.filter((i) => checkedIds[i.id]).length;
  const eodTotal = EOD_PROTOCOL_ITEMS.length;
  const eodPct = Math.round((eodDone / eodTotal) * 100);

  const weeklyDone = WEEKLY_AUDIT_ITEMS.filter((i) => checkedIds[i.id]).length;
  const weeklyTotal = WEEKLY_AUDIT_ITEMS.length;

  return (
    <div className="space-y-8">
      {/* Command Header */}
      <div className="bg-[#1a1a1a] text-white rounded-2xl p-6 sm:p-10 border border-neutral-800">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#ffb519] tracking-wide mb-2">
              Pangea Bocas · Isla Colón Operations
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
              Operations Command Center
            </h1>
            <p className="text-neutral-200 mt-3 text-base sm:text-lg leading-relaxed">
              Follow the daily 3:00 PM protocol, verify passenger manifests, check the Bio Calendar for night tours, and use the official 2027 rate manual.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("pricing")}
              className="px-5 py-3 rounded-lg bg-[#ffb519] text-[#1a1a1a] text-base font-bold hover:bg-[#f0a70c] transition-colors whitespace-nowrap shrink-0"
            >
              2027 Rates Matrix
            </button>
            <a
              href={EXTERNAL_TOOLS.quoteGenerator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#1a1a1a] text-base font-bold hover:bg-neutral-100 transition-colors whitespace-nowrap shrink-0"
            >
              Quote Generator
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={EXTERNAL_TOOLS.bioCalendar.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-neutral-800 text-white text-base font-semibold border border-neutral-600 hover:bg-neutral-700 transition-colors whitespace-nowrap shrink-0"
            >
              Bio Calendar
              <ExternalLink className="w-4 h-4 text-[#ffb519]" />
            </a>
          </div>
        </div>
      </div>

      {/* Live External Tools Bar */}
      <div className="grid md:grid-cols-3 gap-4">
        <a
          href={EXTERNAL_TOOLS.bioCalendar.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 rounded-xl bg-white border border-neutral-300 hover:border-[#ffb519] transition-colors flex items-start justify-between gap-4"
        >
          <div>
            <p className="text-base font-bold text-[#1a1a1a] group-hover:underline">
              Bio Calendar
            </p>
            <p className="text-sm text-neutral-600 mt-1">
              {EXTERNAL_TOOLS.bioCalendar.desc}
            </p>
          </div>
          <ExternalLink className="w-5 h-5 text-[#ffb519] shrink-0 mt-0.5" />
        </a>

        <a
          href={EXTERNAL_TOOLS.quoteGenerator.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 rounded-xl bg-white border border-neutral-300 hover:border-[#ffb519] transition-colors flex items-start justify-between gap-4"
        >
          <div>
            <p className="text-base font-bold text-[#1a1a1a] group-hover:underline">
              Pangea Quote Generator
            </p>
            <p className="text-sm text-neutral-600 mt-1">
              {EXTERNAL_TOOLS.quoteGenerator.desc}
            </p>
          </div>
          <ExternalLink className="w-5 h-5 text-[#ffb519] shrink-0 mt-0.5" />
        </a>

        <a
          href={EXTERNAL_TOOLS.ratesPdf2027.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group p-5 rounded-xl bg-white border border-neutral-300 hover:border-[#ffb519] transition-colors flex items-start justify-between gap-4"
        >
          <div>
            <p className="text-base font-bold text-[#1a1a1a] group-hover:underline">
              Official 2027 Rates PDF
            </p>
            <p className="text-sm text-neutral-600 mt-1">
              {EXTERNAL_TOOLS.ratesPdf2027.desc}
            </p>
          </div>
          <FileText className="w-5 h-5 text-[#1a1a1a] shrink-0 mt-0.5" />
        </a>
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiTile
          label="3:00 PM Protocol"
          value={`${eodDone}/${eodTotal}`}
          note={`${eodPct}% complete today`}
          accent
        />
        <KpiTile
          label="Weekly & Monthly Audit"
          value={`${weeklyDone}/${weeklyTotal}`}
          note="Monday check & sales log"
        />
        <KpiTile
          label="Pre-Paid Rule"
          value="48 hrs"
          note="Full refund if cancelled 48h+"
        />
        <KpiTile
          label="Office AC Range"
          value="22–24°C"
          note="Keep front door closed"
        />
      </div>

      {/* Strict Discount Policy Notice */}
      <div className="rounded-xl border border-red-300 bg-red-50 p-5 sm:p-6 flex items-start gap-4">
        <div className="w-11 h-11 rounded-lg bg-red-100 text-red-700 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-red-950">
            Strict Discount Policy — Approval Required
          </h3>
          <p className="text-base text-red-900 mt-1 leading-relaxed">
            Any discount outside official promotions must be approved by Operations or the CEO. Offering an unapproved discount results in the price difference being deducted directly from your commission.
          </p>
        </div>
      </div>

      {/* Interactive Checklists Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* 3:00 PM Protocol */}
        <Surface className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <Clock className="w-5 h-5 text-[#ffb519]" />
                <h3 className="text-xl font-bold text-[#1a1a1a]">
                  End of Day Protocol (3:00 PM)
                </h3>
              </div>
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-600 hover:text-[#1a1a1a] transition-colors whitespace-nowrap shrink-0"
                title="Reset daily checklist"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>

            <div className="mb-4">
              <div className="h-2.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#ffb519] transition-all duration-300"
                  style={{ width: `${eodPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-2.5">
              {EOD_PROTOCOL_ITEMS.map((item) => {
                const checked = !!checkedIds[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-lg border transition-colors duration-150 ${
                      checked
                        ? "bg-neutral-50 border-neutral-200 text-neutral-500"
                        : "bg-white border-neutral-300 hover:border-[#ffb519] text-[#1a1a1a]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? "bg-[#ffb519] border-[#ffb519] text-[#1a1a1a]"
                          : "border-neutral-400 bg-white"
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className={`text-base leading-snug ${checked ? "line-through" : "font-medium"}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Surface>

        {/* Weekly & Monthly Tasks */}
        <Surface className="p-6 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <Calendar className="w-5 h-5 text-[#1a1a1a]" />
              <h3 className="text-xl font-bold text-[#1a1a1a]">
                Weekly & Monthly Tasks
              </h3>
            </div>

            <div className="space-y-2.5 mb-6">
              {WEEKLY_AUDIT_ITEMS.map((item) => {
                const checked = !!checkedIds[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    className={`w-full text-left flex items-start gap-3 p-3.5 rounded-lg border transition-colors duration-150 ${
                      checked
                        ? "bg-neutral-50 border-neutral-200 text-neutral-500"
                        : "bg-white border-neutral-300 hover:border-[#ffb519] text-[#1a1a1a]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        checked
                          ? "bg-[#ffb519] border-[#ffb519] text-[#1a1a1a]"
                          : "border-neutral-400 bg-white"
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span className={`text-base leading-snug ${checked ? "line-through" : "font-medium"}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-300">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-sm font-bold text-[#1a1a1a]">
                  Sales Log Requirement: No Log = No Commission
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate("commissions")}
                  className="text-sm font-bold text-[#1a1a1a] underline decoration-[#ffb519] decoration-2 underline-offset-4 hover:text-[#9c6600] whitespace-nowrap shrink-0"
                >
                  Open Sales Log
                </button>
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed">
                Required fields: Order #, Client Name, Amount ($), and Source ({SALES_SOURCES.join(" · ")}).
              </p>
            </div>
          </div>
        </Surface>
      </div>

      {/* Boat Activation Simulator */}
      <BoatActivationVisualizer />

      {/* 2027 Payment, Contact & Safety Policies (from PANGEA_RATES_2027) */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Surface className="p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-[#1a1a1a]">
            <CreditCard className="w-5 h-5 text-[#ffb519]" />
            Payment & Banking Details
          </div>
          <div className="text-sm text-neutral-700 space-y-1.5 leading-relaxed">
            <p><strong>Entity:</strong> {COMPANY_PAYMENT_INFO.legalName}</p>
            <p><strong>RUC:</strong> <span className="font-mono">{COMPANY_PAYMENT_INFO.ruc}</span></p>
            <p><strong>Bank:</strong> {COMPANY_PAYMENT_INFO.bank}</p>
            <p><strong>Account:</strong> <span className="font-mono font-bold text-[#1a1a1a]">{COMPANY_PAYMENT_INFO.account}</span></p>
            <p><strong>Proof Email:</strong> {COMPANY_PAYMENT_INFO.proofEmail}</p>
            <p className="text-neutral-600 pt-1">
              PayPal, Visa/MC/Amex (auth form), Bank Transfer, Yappy, or Direct Deposit.
            </p>
          </div>
        </Surface>

        <Surface className="p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-[#1a1a1a]">
            <Phone className="w-5 h-5 text-[#ffb519]" />
            Official Contacts & Reservations
          </div>
          <div className="text-sm text-neutral-700 space-y-2 leading-relaxed">
            <div>
              <p className="font-bold text-[#1a1a1a]">Front Desk</p>
              <p>{COMPANY_PAYMENT_INFO.frontDesk.email}</p>
              <p className="font-mono text-xs sm:text-sm">{COMPANY_PAYMENT_INFO.frontDesk.phones}</p>
              <p className="font-mono text-xs sm:text-sm">WA: {COMPANY_PAYMENT_INFO.frontDesk.whatsapp}</p>
            </div>
            <div className="pt-2 border-t border-neutral-200">
              <p className="font-bold text-[#1a1a1a]">Operations & CS</p>
              <p>{COMPANY_PAYMENT_INFO.operations.email}</p>
              <p className="font-mono text-xs sm:text-sm">{COMPANY_PAYMENT_INFO.operations.phone}</p>
              <p className="font-mono text-xs sm:text-sm">WA: {COMPANY_PAYMENT_INFO.operations.whatsapp}</p>
            </div>
          </div>
        </Surface>

        <Surface className="p-6 space-y-3">
          <div className="flex items-center gap-2 text-base font-bold text-[#1a1a1a]">
            <Users className="w-5 h-5 text-[#ffb519]" />
            2027 Age Guidelines & Cancellations
          </div>
          <ul className="text-sm text-neutral-700 space-y-1">
            {COMPANY_PAYMENT_INFO.recommendedAges.map((a) => (
              <li key={a.activity} className="flex justify-between gap-2">
                <span>{a.activity}</span>
                <span className="font-mono font-semibold text-[#1a1a1a] shrink-0">{a.range}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-neutral-600 pt-2 border-t border-neutral-200 leading-relaxed">
            Special waiver required outside these ages. Cancellations must be sent in writing to info@pangeabocas.com (48h+ 100%, 24h 50%, &lt;24h/no-show 0%).
          </p>
        </Surface>
      </div>

      {/* Office Rules & Security */}
      <Surface className="p-6">
        <div className="flex items-center gap-2.5 pb-4 border-b border-neutral-200 mb-5">
          <ShieldAlert className="w-5 h-5 text-[#ffb519]" />
          <h3 className="text-xl font-bold text-[#1a1a1a]">Office Rules & Security</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center gap-2 text-base font-bold text-[#1a1a1a] mb-2">
              <Thermometer className="w-4 h-4 text-neutral-600" />
              Environment
            </div>
            <ul className="text-base text-neutral-700 space-y-1.5 leading-relaxed">
              <li>Turn on TVs upon arrival.</li>
              <li>Keep AC between <strong className="text-[#1a1a1a]">22°C – 24°C</strong>.</li>
              <li>Keep front door closed whenever AC is running.</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 text-base font-bold text-[#1a1a1a] mb-2">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              Security
            </div>
            <ul className="text-base text-neutral-700 space-y-1.5 leading-relaxed">
              <li>Never leave the door open if reception is empty.</li>
              <li>No unauthorized entry — always ask first.</li>
              <li><strong className="text-[#1a1a1a]">Mr. Marshall:</strong> Not here until confirmed available.</li>
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-2 text-base font-bold text-[#1a1a1a] mb-2">
              <Smartphone className="w-4 h-4 text-emerald-700" />
              Communication
            </div>
            <ul className="text-base text-neutral-700 space-y-1.5 leading-relaxed">
              <li>Never use personal phones for client contact.</li>
              <li>Use official company channels only.</li>
              <li>Arrive on time every day.</li>
            </ul>
          </div>
        </div>
      </Surface>

      {/* Quick Navigation Tiles */}
      <div className="grid md:grid-cols-3 gap-4">
        <Surface className="p-5" onClick={() => onNavigate("pricing")}>
          <div className="w-11 h-11 rounded-lg bg-[#ffb519] text-[#1a1a1a] flex items-center justify-center mb-3">
            <DollarSign className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">Master 2027 Base Rates</h3>
          <p className="text-sm text-neutral-700 mt-1">
            Base rates only: Boat Rentals, Rewind Bocas Half Days, Romantic Cruises, Trails, River Safari, Fishing & VIP.
          </p>
        </Surface>

        <Surface className="p-5" onClick={() => onNavigate("templates")}>
          <div className="w-11 h-11 rounded-lg bg-[#1a1a1a] text-[#ffb519] flex items-center justify-center mb-3">
            <Copy className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">Guest Templates</h3>
          <p className="text-sm text-neutral-700 mt-1">
            Auto-fill guest details and copy WhatsApp or Email messages in one click.
          </p>
        </Surface>

        <Surface className="p-5" onClick={() => onNavigate("sales")}>
          <div className="w-11 h-11 rounded-lg bg-neutral-100 text-[#1a1a1a] flex items-center justify-center mb-3">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#1a1a1a]">Sales Playbook</h3>
          <p className="text-sm text-neutral-700 mt-1">
            Rewind Bocas half days, new services, wildlife talking points, and boat rental scripts.
          </p>
        </Surface>
      </div>
    </div>
  );
};
