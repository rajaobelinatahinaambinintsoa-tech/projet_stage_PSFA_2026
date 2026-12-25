"use client";
import React from "react";
import { ProtocoleSommaire } from "./protocoles";
import { ProtocolCard } from "./ProtocolCard";

interface ProtocolListProps {
  protocoles: ProtocoleSommaire[];
  isLoading: boolean;
  onSelectProtocol: (id: number) => void;
}

export const ProtocolList: React.FC<ProtocolListProps> = ({
  protocoles,
  isLoading,
  onSelectProtocol,
}) => {
  // Affichage pendant le chargement (Skeletons)
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="bg-gray-100 animate-pulse h-48 rounded-lg p-5"
          >
            <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
            <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  // Affichage si aucun protocole ne correspond à la recherche
  if (protocoles.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
        <p className="text-gray-500 font-medium">
          Aucun protocole de soin trouvé.
        </p>
        <p className="text-sm text-gray-400 mt-1">
          Essayez de modifier vos mots-clés ou filtres.
        </p>
      </div>
    );
  }

  // Affichage de la liste des fiches
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {protocoles.map((protocole) => (
        <ProtocolCard
          key={protocole.idProtocole}
          protocole={protocole}
          onSelect={onSelectProtocol}
        />
      ))}
    </div>
  );
};
