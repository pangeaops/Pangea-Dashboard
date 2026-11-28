import React, { useEffect, useState } from "react";
import { Award, Briefcase, Calendar, Check, Clock, DollarSign, ExternalLink, Info, Users } from "lucide-react";
import { EXTERNAL_TOOLS, TOURISM_CONCEPTS, TRAINING_RESOURCES } from "../data/pangeaData";
import { KpiTile, SectionHeader, Surface } from "../components/ui/Primitives";

const TRAINING_STORAGE_KEY = "pangea_training_completed_v1";

export const ResourcesModule: React.FC = () => {
  const [completed, setCompleted] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(TRAINING_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(TRAINING_STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage errors
    }
  }, [completed]);

  const toggleCourse = (id: string) => {
    setCompleted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const doneCount = TRAINING_RESOURCES.filter((r) => completed[r.id]).length;
  const totalCount = TRAINING_RESOURCES.length;
  const pct = Math.round((doneCount / totalCount) * 100);
  const completedMinutes = TRAINING_RESOURCES.filter((r) => completed[r.id]).reduce(
    (sum, r) => sum + r.minutes,
    0
  );
  const totalMinutes = TRAINING_RESOURCES.reduce((sum, r) => sum + r.minutes, 0);

  return (
    <div className="space-y-8">
      <SectionHeader
        title="External Training & Tools"
        subtitle="Track mandatory systems certifications and open live Pangea tools."
        rightSlot={
          <div className="flex flex-wrap gap-2">
            <a
              href={EXTERNAL_TOOLS.bioCalendar.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#ffb519] text-[#1a1a1a] text-sm font-bold hover:bg-[#f0a70c] transition-colors whitespace-nowrap shrink-0"
            >
              <Calendar className="w-4 h-4" />
              Bio Calendar
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={EXTERNAL_TOOLS.quoteGenerator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1a1a1a] text-white text-sm font-semibold hover:bg-neutral-800 transition-colors whitespace-nowrap shrink-0"
            >
              Quote Generator
              <ExternalLink className="w-4 h-4 text-[#ffb519]" />
            </a>
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <KpiTile
          label="Modules Completed"
          value={`${doneCount}/${totalCount}`}
          note={`${pct}% curriculum readiness`}
          accent
        />
        <KpiTile
          label="Training Hours Logged"
          value={`${(completedMinutes / 60).toFixed(1)}h`}
          note={`Out of ${(totalMinutes / 60).toFixed(1)}h total curriculum`}
        />
        <Surface className="p-5 flex flex-col justify-center">
          <div className="flex items-center justify-between text-sm font-bold text-[#1a1a1a] mb-2">
            <span>Certification Progress</span>
            <span className="font-mono tabular-nums">{pct}%</span>
          </div>
          <div className="h-3 w-full bg-neutral-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#ffb519] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="text-sm text-neutral-600 mt-2">
            Mark each module complete once finished.
          </p>
        </Surface>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {TRAINING_RESOURCES.map((res) => {
          const isDone = !!completed[res.id];
          return (
            <Surface key={res.id} className="p-6 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-sm text-neutral-600">
                    <strong className="text-[#1a1a1a]">{res.category}</strong> · {res.cost}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCourse(res.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-bold border transition-colors whitespace-nowrap shrink-0 ${
                      isDone
                        ? "bg-[#ffb519] border-[#ffb519] text-[#1a1a1a]"
                        : "bg-white border-neutral-300 text-neutral-700 hover:border-[#1a1a1a]"
                    }`}
                  >
                    <Check className="w-4 h-4" />
                    {isDone ? "Completed" : "Mark Done"}
                  </button>
                </div>

                <h3 className="text-xl font-bold text-[#1a1a1a] flex items-center gap-2">
                  <a
                    href={res.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline inline-flex items-center gap-1.5"
                  >
                    {res.title}
                    <ExternalLink className="w-4 h-4 text-neutral-500" />
                  </a>
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-600 mt-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {res.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-4 h-4" />
                    {res.focus}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-neutral-50 border border-neutral-200 text-sm text-neutral-800 leading-relaxed">
                <strong className="text-[#1a1a1a]">Study Focus:</strong> {res.tip}
              </div>
            </Surface>
          );
        })}
      </div>
    </div>
  );
};

export const TourismModule: React.FC = () => {
  const [rackPrice, setRackPrice] = useState<number>(203);
  const [partnerTier, setPartnerTier] = useState<0 | 0.1 | 0.15 | 0.2>(0.15);

  const commission = rackPrice * partnerTier;
  const netRate = rackPrice - commission;

  const getIcon = (id: string) => {
    if (id === "b2c-b2b") return <Users className="w-6 h-6 text-[#ffb519]" />;
    if (id === "rates") return <DollarSign className="w-6 h-6 text-[#ffb519]" />;
    return <Briefcase className="w-6 h-6 text-[#ffb519]" />;
  };

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Tourism Industry 101"
        subtitle="Understanding how B2C, B2B, Rack Rates, Net Rates, and FIT vs. Private bookings flow."
      />

      <Surface className="p-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
          <div>
            <h3 className="text-lg font-bold text-[#1a1a1a]">
              Interactive Rate Flow Simulator (Rack − Net = Commission)
            </h3>
            <p className="text-sm text-neutral-600 mt-0.5">
              Adjust the public Rack Rate and sales channel to see how revenue splits.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1 p-1 bg-neutral-100 rounded-lg border border-neutral-300 w-fit">
            {[
              { label: "B2C Direct (0%)", value: 0 },
              { label: "Escudo Cap (10%)", value: 0.1 },
              { label: "B2B Standard (15%)", value: 0.15 },
              { label: "Key Partner (20%)", value: 0.2 },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setPartnerTier(opt.value as 0 | 0.1 | 0.15 | 0.2)}
                className={`px-3 py-2 text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  partnerTier === opt.value
                    ? "bg-[#1a1a1a] text-white"
                    : "text-neutral-700 hover:text-[#1a1a1a]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid md:grid-cols-4 gap-4 items-center">
          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-1.5">
              Sample Rack Rate ($)
            </label>
            <input
              type="number"
              min={20}
              max={5000}
              value={rackPrice}
              onChange={(e) => setRackPrice(Math.max(1, Number(e.target.value) || 0))}
              className="w-full px-3.5 py-2.5 text-base font-mono tabular-nums bg-white border border-neutral-300 rounded-lg focus:outline-none focus:border-[#ffb519]"
            />
          </div>
          <KpiTile
            label="Public Rack Rate"
            value={`$${rackPrice.toFixed(2)}`}
            note="What the guest pays"
          />
          <KpiTile
            label="Pangea Net Rate"
            value={`$${netRate.toFixed(2)}`}
            note="Confidential · Pangea receives"
            accent
          />
          <KpiTile
            label="Seller Commission"
            value={`$${commission.toFixed(2)}`}
            note={`${Math.round(partnerTier * 100)}% retained by partner`}
          />
        </div>
      </Surface>

      <div className="grid md:grid-cols-3 gap-5">
        {TOURISM_CONCEPTS.map((concept) => (
          <Surface key={concept.id} className="p-6 flex flex-col gap-3">
            <div className="w-12 h-12 rounded-lg bg-[#1a1a1a] flex items-center justify-center">
              {getIcon(concept.id)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1a1a1a]">{concept.title}</h3>
              <p className="text-sm text-neutral-600 mt-0.5 font-medium">{concept.summary}</p>
            </div>
            <p className="text-base text-neutral-800 leading-relaxed">{concept.content}</p>
          </Surface>
        ))}
      </div>

      <div className="bg-[#1a1a1a] text-neutral-200 p-6 rounded-2xl border border-neutral-800">
        <h4 className="text-[#ffb519] text-lg font-bold mb-2 flex items-center gap-2">
          <Info className="w-5 h-5" />
          Why do we pay commissions?
        </h4>
        <p className="text-base leading-relaxed">
          We pay commissions (10% for Escudo de Veraguas; 15%–20% on standard tours) to agencies and hotels because they act as our extended sales team.{" "}
          <strong className="text-white">Never discuss Net Rates with a tourist.</strong> Net rates are strictly confidential business data.
        </p>
      </div>
    </div>
  );
};
