import React from "react";

export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  rightSlot?: React.ReactNode;
}> = ({ title, subtitle, rightSlot }) => (
  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-5 border-b border-neutral-200">
    <div>
      <div className="flex items-center gap-3 mb-1.5">
        <span className="inline-block w-3 h-3 rounded-sm bg-[#ffb519]" aria-hidden="true" />
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#1a1a1a] tracking-tight text-balance">
          {title}
        </h2>
      </div>
      {subtitle && <p className="text-base sm:text-lg text-neutral-700 max-w-3xl leading-relaxed">{subtitle}</p>}
    </div>
    {rightSlot && <div className="shrink-0">{rightSlot}</div>}
  </div>
);

export const Surface: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = "", onClick }) => {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`text-left w-full bg-white rounded-xl border border-neutral-300 transition-colors duration-150 hover:border-[#ffb519] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffb519] ${className}`}
      >
        {children}
      </button>
    );
  }
  return (
    <div className={`bg-white rounded-xl border border-neutral-300 ${className}`}>
      {children}
    </div>
  );
};

export const KpiTile: React.FC<{
  label: string;
  value: string;
  note?: string;
  accent?: boolean;
}> = ({ label, value, note, accent = false }) => (
  <div
    className={`rounded-xl border p-5 sm:p-6 ${
      accent ? "bg-[#1a1a1a] text-white border-[#1a1a1a]" : "bg-neutral-50 text-[#1a1a1a] border-neutral-300"
    }`}
  >
    <p className={`text-sm font-semibold ${accent ? "text-neutral-200" : "text-neutral-700"}`}>{label}</p>
    <p className={`text-3xl sm:text-4xl font-extrabold mt-1.5 tabular-nums ${accent ? "text-[#ffb519]" : "text-[#1a1a1a]"}`}>
      {value}
    </p>
    {note && <p className={`text-sm mt-1.5 ${accent ? "text-neutral-300" : "text-neutral-600"}`}>{note}</p>}
  </div>
);
