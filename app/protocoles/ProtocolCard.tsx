"use client";
import React from "react";
import { ProtocoleSommaire } from "./protocoles";

interface ProtocolCardProps {
  protocole: ProtocoleSommaire;
  onSelect: (id: number) => void;
}

export const ProtocolCard: React.FC<ProtocolCardProps> = ({
  protocole,
  onSelect,
}) => {
  const dateFormatee = new Date(protocole.misAJourLe).toLocaleDateString(
    "fr-FR",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    },
  );

  return (
    <div
      onClick={() => onSelect(protocole.idProtocole)}
      className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md hover:border-blue-500 transition-all cursor-pointer flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full">
            {protocole.categorie?.nomCategorie || "Général"}
          </span>
          <span className="text-xs text-gray-400">MAJ: {dateFormatee}</span>
        </div>

        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {protocole.titre}
        </h3>

        {protocole.descriptionCourte && (
          <p className="text-sm text-gray-600 line-clamp-3 mb-4">
            {protocole.descriptionCourte}
          </p>
        )}
      </div>

      <div className="pt-3 border-t border-gray-100 flex justify-end">
        <span className="text-sm font-medium text-blue-600 hover:text-blue-800 flex items-center gap-1">
          Consulter le protocole &rarr;
        </span>
      </div>
    </div>
  );
};
