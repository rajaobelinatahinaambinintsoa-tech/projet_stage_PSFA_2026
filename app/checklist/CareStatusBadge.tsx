import React from "react";
import { StatutSoin } from "./care";

interface CareStatusBadgeProps {
  statut: StatutSoin;
}

export const CareStatusBadge: React.FC<CareStatusBadgeProps> = ({ statut }) => {
  const styles: Record<
    StatutSoin,
    { bg: string; text: string; label: string }
  > = {
    A_FAIRE: { bg: "bg-amber-100", text: "text-amber-800", label: "À faire" },
    EFFECTUE: {
      bg: "bg-emerald-100",
      text: "text-emerald-800",
      label: "Effectué",
    },
    ANNULE: { bg: "bg-rose-100", text: "text-rose-800", label: "Annulé" },
  };

  const current = styles[statut] || styles.A_FAIRE;

  return (
    <span
      className={`px-2.5 py-1 rounded-full text-xs font-medium ${current.bg} ${current.text}`}
    >
      {current.label}
    </span>
  );
};
