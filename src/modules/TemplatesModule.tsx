import React, { useMemo, useState } from "react";
import { Check, Copy, Mail, MessageCircle, Search, SlidersHorizontal } from "lucide-react";
import { COMMUNICATION_TEMPLATES } from "../data/pangeaData";
import { SectionHeader, Surface } from "../components/ui/Primitives";

interface TemplateVars {
  guestName: string;
  staffName: string;
  tourName: string;
  date: string;
  time: string;
  orderNumber: string;
  rackRate: string;
}

export const TemplatesModule: React.FC = () => {
  const [channel, setChannel] = useState<"all" | "whatsapp" | "email">("all");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAutoFill, setShowAutoFill] = useState(true);

  const [vars, setVars] = useState<TemplateVars>({
    guestName: "",
    staffName: "",
    tourName: "",
    date: "",
    time: "",
    orderNumber: "",
    rackRate: "",
  });

  const fillText = (raw: string) => {
    let out = raw;
    if (vars.guestName.trim()) out = out.replaceAll("[Guest Name]", vars.guestName.trim());
    if (vars.staffName.trim()) out = out.replaceAll("[Staff Name]", vars.staffName.trim());
    if (vars.tourName.trim()) out = out.replaceAll("[Tour Name]", vars.tourName.trim());
    if (vars.date.trim()) out = out.replaceAll("[Date]", vars.date.trim());
    if (vars.time.trim()) out = out.replaceAll("[Time]", vars.time.trim());
    if (vars.orderNumber.trim()) out = out.replaceAll("[Order Number]", vars.orderNumber.trim());
    if (vars.rackRate.trim()) out = out.replaceAll("[Rack Rate]", vars.rackRate.trim());
    return out;
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    }
  };

  const filteredWhatsApp = useMemo(() => {
    if (channel === "email") return [];
    const q = search.trim().toLowerCase();
    return COMMUNICATION_TEMPLATES.whatsapp.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.context.toLowerCase().includes(q) ||
        t.text.toLowerCase().includes(q)
    );
  }, [channel, search]);

  const filteredEmail = useMemo(() => {
    if (channel === "whatsapp") return [];
    const q = search.trim().toLowerCase();
    return COMMUNICATION_TEMPLATES.email.filter(
      (t) =>
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.body.toLowerCase().includes(q)
    );
  }, [channel, search]);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Communication Templates"
        subtitle="Standardized WhatsApp & Email scripts with live guest auto-fill and one-click copy."
        rightSlot={
          <button
            type="button"
            onClick={() => setShowAutoFill((s) => !s)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-300 bg-white text-sm font-semibold text-[#1a1a1a] hover:border-[#ffb519] transition-colors whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
            {showAutoFill ? "Hide Auto-Fill" : "Show Auto-Fill"}
          </button>
        }
      />

      {showAutoFill && (
        <Surface className="p-5 bg-neutral-50">
          <div className="flex items-center justify-between gap-4 mb-3">
            <p className="text-sm font-bold text-[#1a1a1a]">
              Quick Auto-Fill Placeholders (Optional)
            </p>
            <button
              type="button"
              onClick={() =>
                setVars({
                  guestName: "",
                  staffName: "",
                  tourName: "",
                  date: "",
                  time: "",
                  orderNumber: "",
                  rackRate: "",
                })
              }
              className="text-sm font-semibold text-neutral-700 hover:text-[#1a1a1a] underline whitespace-nowrap shrink-0"
            >
              Clear fields
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {[
              { key: "guestName", label: "Guest Name", placeholder: "Elena" },
              { key: "staffName", label: "Staff Name", placeholder: "Carlos" },
              { key: "tourName", label: "Tour Name", placeholder: "Bocas Explorer" },
              { key: "date", label: "Date", placeholder: "Dec 12" },
              { key: "time", label: "Time", placeholder: "8:45 AM" },
              { key: "orderNumber", label: "Order #", placeholder: "12345" },
              { key: "rackRate", label: "Base Rack ($)", placeholder: "1300" },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-xs font-semibold text-neutral-700 mb-1">
                  {field.label}
                </label>
                <input
                  type="text"
                  value={vars[field.key as keyof TemplateVars]}
                  onChange={(e) =>
                    setVars((prev) => ({ ...prev, [field.key]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-md focus:outline-none focus:border-[#ffb519]"
                />
              </div>
            ))}
          </div>
        </Surface>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-300 w-fit">
          {[
            { id: "all", label: "All Channels" },
            { id: "whatsapp", label: `WhatsApp (${COMMUNICATION_TEMPLATES.whatsapp.length})` },
            { id: "email", label: `Email (${COMMUNICATION_TEMPLATES.email.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setChannel(tab.id as "all" | "whatsapp" | "email")}
              className={`px-3.5 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                channel === tab.id
                  ? "bg-[#1a1a1a] text-white"
                  : "text-neutral-700 hover:text-[#1a1a1a]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter templates..."
            className="w-full pl-9 pr-3 py-2.5 text-base bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
          />
        </div>
      </div>

      <div className={`grid gap-8 ${channel === "all" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
        {filteredWhatsApp.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2 pb-2 border-b border-neutral-200">
              <MessageCircle className="w-5 h-5 text-emerald-700" />
              WhatsApp Quick Replies
            </h3>
            {filteredWhatsApp.map((t) => {
              const filled = fillText(t.text);
              const isCopied = copiedId === t.id;
              return (
                <Surface key={t.id} className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h4 className="font-bold text-[#1a1a1a] text-base">{t.title}</h4>
                      <p className="text-sm text-neutral-600 mt-0.5">{t.context}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(t.id, filled)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-bold border transition-colors whitespace-nowrap shrink-0 ${
                        isCopied
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-[#ffb519] border-[#ffb519] text-[#1a1a1a] hover:bg-[#f0a70c]"
                      }`}
                    >
                      {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {isCopied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="mt-3 bg-neutral-50 p-4 rounded-lg border border-neutral-200 text-sm text-[#1a1a1a] font-mono whitespace-pre-wrap leading-relaxed">
                    {filled}
                  </pre>
                </Surface>
              );
            })}
          </div>
        )}

        {filteredEmail.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2 pb-2 border-b border-neutral-200">
              <Mail className="w-5 h-5 text-blue-700" />
              Formal Email Templates
            </h3>
            {filteredEmail.map((t) => {
              const filledSubject = fillText(t.subject);
              const filledBody = fillText(t.body);
              const fullEmailCopy = `Subject: ${filledSubject}\n\n${filledBody}`;
              const isCopied = copiedId === t.id;
              return (
                <Surface key={t.id} className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h4 className="font-bold text-[#1a1a1a] text-base">{t.title}</h4>
                      <p className="text-sm text-neutral-600 mt-0.5">
                        Subject: <span className="text-[#1a1a1a] font-semibold">{filledSubject}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(t.id, fullEmailCopy)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-sm font-bold border transition-colors whitespace-nowrap shrink-0 ${
                        isCopied
                          ? "bg-emerald-600 border-emerald-600 text-white"
                          : "bg-[#ffb519] border-[#ffb519] text-[#1a1a1a] hover:bg-[#f0a70c]"
                      }`}
                    >
                      {isCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {isCopied ? "Copied" : "Copy Email"}
                    </button>
                  </div>
                  <pre className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 text-sm text-[#1a1a1a] font-mono whitespace-pre-wrap max-h-72 overflow-y-auto leading-relaxed">
                    {filledBody}
                  </pre>
                </Surface>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
