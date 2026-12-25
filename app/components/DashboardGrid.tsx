// app/components/DashboardGrid.tsx
"use client";
import { TabType } from "./NavigationTabs";

interface DashboardGridProps {
  onSelectTab: (tab: TabType) => void;
}

export default function DashboardGrid({ onSelectTab }: DashboardGridProps) {
  const cards = [
    {
      id: "checklist" as TabType,
      title: "Checklist des Soins du Jour",
      description:
        "Consulter et valider les actes de soins prévus pour vos patients.",
      badge: "En ligne",
      color: "border-l-blue-600",
    },
    {
      id: "calculator" as TabType,
      title: "Calculateur Médical",
      description:
        "Calculer rapidement les débits de perfusion, IMC et scores médicaux.",
      badge: "Hors-ligne",
      color: "border-l-emerald-600",
    },
    {
      id: "dar" as TabType,
      title: "Générateur de Transmission DAR",
      description:
        "Structurez rapidement vos observations (Données, Actions, Résultats).",
      badge: "Hors-ligne",
      color: "border-l-purple-600",
    },
    {
      id: "protocoles" as TabType,
      title: "Aide-Mémoire des Protocoles",
      description:
        "Rechercher et consulter les procédures officielles de la polyclinique.",
      badge: "En ligne",
      color: "border-l-indigo-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
      {cards.map((card) => (
        <div
          key={card.id}
          onClick={() => onSelectTab(card.id)}
          className={`bg-white p-5 rounded-lg border border-slate-200 border-l-4 ${card.color} shadow-sm hover:shadow-md cursor-pointer transition-all flex flex-col justify-between`}
        >
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-lg text-slate-800">
                {card.title}
              </h3>
              <span className="text-xs font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                {card.badge}
              </span>
            </div>
            <p className="text-sm text-slate-600 mb-4">{card.description}</p>
          </div>
          <span className="text-xs font-semibold text-blue-600 hover:underline">
            Accéder à l&apos;outil &rarr;
          </span>
        </div>
      ))}
    </div>
  );
}
