import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Anchor,
  Award,
  BookOpen,
  Calendar,
  Copy,
  DollarSign,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
  Menu,
  MessageCircle,
  TrendingUp,
  X,
} from "lucide-react";
import { EXTERNAL_TOOLS } from "./data/pangeaData";
import { NavTabId, OperationsHome } from "./modules/OperationsHome";
import { PricingModule } from "./modules/PricingModule";
import { TemplatesModule } from "./modules/TemplatesModule";
import { SalesPlaybookModule } from "./modules/SalesPlaybookModule";
import { CommissionsModule } from "./modules/CommissionsModule";
import { FleetModule } from "./modules/FleetModule";
import { DestinationsModule } from "./modules/DestinationsModule";
import { ResourcesModule, TourismModule } from "./modules/TrainingAndTourismModule";

interface NavItem {
  id: NavTabId;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: "welcome", label: "Operations Home", icon: <BookOpen className="w-5 h-5" /> },
  { id: "pricing", label: "2027 Rates Matrix", icon: <DollarSign className="w-5 h-5" /> },
  { id: "templates", label: "Templates", icon: <Copy className="w-5 h-5" /> },
  { id: "sales", label: "Sales Playbook", icon: <MessageCircle className="w-5 h-5" /> },
  { id: "commissions", label: "CX Commissions", icon: <TrendingUp className="w-5 h-5" /> },
  { id: "fleet", label: "Our Fleet", icon: <Anchor className="w-5 h-5" /> },
  { id: "destinations", label: "Destinations", icon: <MapPin className="w-5 h-5" /> },
  { id: "resources", label: "External Training", icon: <GraduationCap className="w-5 h-5" /> },
  { id: "tourism101", label: "Tourism 101", icon: <Award className="w-5 h-5" /> },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTabId>("welcome");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeNav = NAV_ITEMS.find((item) => item.id === activeTab) ?? NAV_ITEMS[0];

  const handleSelectTab = (id: NavTabId) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderContent = () => {
    switch (activeTab) {
      case "welcome":
        return <OperationsHome onNavigate={handleSelectTab} />;
      case "pricing":
        return <PricingModule />;
      case "templates":
        return <TemplatesModule />;
      case "sales":
        return <SalesPlaybookModule />;
      case "commissions":
        return <CommissionsModule />;
      case "fleet":
        return <FleetModule />;
      case "destinations":
        return <DestinationsModule />;
      case "resources":
        return <ResourcesModule />;
      case "tourism101":
        return <TourismModule />;
      default:
        return <OperationsHome onNavigate={handleSelectTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] flex flex-col lg:flex-row">
      {/* Mobile Top Bar */}
      <header className="lg:hidden bg-[#1a1a1a] text-white h-14 px-4 flex items-center justify-between sticky top-0 z-50 border-b border-neutral-800">
        <button
          type="button"
          onClick={() => handleSelectTab("welcome")}
          className="text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          Pangea Bocas
        </button>
        <div className="flex items-center gap-3">
          <span className="text-sm text-[#ffb519] font-semibold truncate max-w-[160px]">
            {activeNav.label}
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            className="p-2 rounded-lg text-[#ffb519] hover:bg-neutral-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#1a1a1a] text-neutral-200 flex flex-col justify-between transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 shrink-0 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col flex-1 min-h-0">
          <div className="px-6 py-5 border-b border-neutral-800 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleSelectTab("welcome")}
              className="text-left focus-visible:outline-none"
            >
              <span className="block text-2xl font-extrabold tracking-tight text-white whitespace-nowrap">
                Pangea Bocas
              </span>
              <span className="block text-xs font-bold text-[#ffb519] mt-0.5">
                Operations Academy
              </span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1.5 text-neutral-400 hover:text-white"
              aria-label="Close sidebar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto p-3.5 space-y-1" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-base transition-colors duration-150 whitespace-nowrap ${
                    isActive
                      ? "bg-[#ffb519] text-[#1a1a1a] font-bold"
                      : "text-neutral-200 font-medium hover:bg-neutral-800 hover:text-white"
                  }`}
                >
                  {item.icon}
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* External Quick Tools in Sidebar */}
        <div className="p-4 m-3 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2.5">
          <p className="text-xs font-bold text-[#ffb519]">Live Operations Tools</p>
          <a
            href={EXTERNAL_TOOLS.bioCalendar.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-sm font-semibold text-white transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#ffb519]" />
              Bio Calendar
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
          </a>
          <a
            href={EXTERNAL_TOOLS.quoteGenerator.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-sm font-semibold text-white transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-[#ffb519]" />
              Quote Generator
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
          </a>
          <a
            href={EXTERNAL_TOOLS.ratesPdf2027.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-sm font-semibold text-white transition-colors"
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#ffb519]" />
              2027 Rates PDF
            </span>
            <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
          </a>
        </div>
      </aside>

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 bg-white">
        {/* Desktop Top Header */}
        <header className="hidden lg:flex items-center justify-between gap-8 h-16 px-8 border-b border-neutral-200 bg-white sticky top-0 z-30">
          <div className="flex items-center gap-2 text-base">
            <span className="text-neutral-600">Pangea Operations</span>
            <span className="text-neutral-300">/</span>
            <span className="font-bold text-[#1a1a1a]">{activeNav.label}</span>
          </div>

          <nav className="flex items-center gap-6 text-sm font-semibold text-neutral-700">
            <button
              type="button"
              onClick={() => handleSelectTab("pricing")}
              className={`hover:text-[#1a1a1a] transition-colors whitespace-nowrap shrink-0 ${
                activeTab === "pricing" ? "text-[#1a1a1a] font-bold underline decoration-[#ffb519] decoration-2 underline-offset-4" : ""
              }`}
            >
              2027 Rates
            </button>
            <a
              href={EXTERNAL_TOOLS.bioCalendar.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1a1a1a] transition-colors whitespace-nowrap shrink-0"
            >
              Bio Calendar
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
            </a>
            <a
              href={EXTERNAL_TOOLS.quoteGenerator.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#1a1a1a] transition-colors whitespace-nowrap shrink-0"
            >
              Quote Generator
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
            </a>
            <button
              type="button"
              onClick={() => handleSelectTab("templates")}
              className={`hover:text-[#1a1a1a] transition-colors whitespace-nowrap shrink-0 ${
                activeTab === "templates" ? "text-[#1a1a1a] font-bold underline decoration-[#ffb519] decoration-2 underline-offset-4" : ""
              }`}
            >
              Templates
            </button>
          </nav>

          <button
            type="button"
            onClick={() => handleSelectTab("welcome")}
            className="px-4 py-2 rounded-lg bg-[#ffb519] text-[#1a1a1a] text-sm font-bold hover:bg-[#f0a70c] transition-colors whitespace-nowrap shrink-0"
          >
            3:00 PM Checklist
          </button>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-6 sm:py-8">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
