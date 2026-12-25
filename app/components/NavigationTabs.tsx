// app/components/NavigationTabs.tsx
"use client";

export type TabType = "checklist" | "calculator" | "dar" | "protocoles";

interface NavigationTabsProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function NavigationTabs({
  activeTab,
  setActiveTab,
}: NavigationTabsProps) {
  const tabs = [
    {
      id: "checklist" as TabType,
      label: "Checklist des Soins",
      badge: "En ligne",
      isOnline: true,
    },
    {
      id: "calculator" as TabType,
      label: "Calculateur Médical",
      badge: "Hors-ligne",
      isOnline: false,
    },
    {
      id: "dar" as TabType,
      label: "Générateur DAR",
      badge: "Hors-ligne",
      isOnline: false,
    },
    {
      id: "protocoles" as TabType,
      label: "Protocoles de Soin",
      badge: "En ligne",
      isOnline: true,
    },
  ];

  return (
    <nav className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-2">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all shadow-sm ${
              isActive
                ? "bg-blue-700 text-white shadow-md"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                isActive
                  ? "bg-white/20 text-white"
                  : tab.isOnline
                    ? "bg-green-100 text-green-700"
                    : "bg-amber-100 text-amber-700"
              }`}
            >
              {tab.badge}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
