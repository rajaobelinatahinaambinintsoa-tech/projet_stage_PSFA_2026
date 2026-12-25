"use client";
import React from "react";
import { Soin } from "./care";
import { CareItemCard } from "./CareItemCard";

interface CareListProps {
  soins: Soin[];
  isLoading: boolean;
  onCareUpdated: () => void;
}

export const CareList: React.FC<CareListProps> = ({
  soins,
  isLoading,
  onCareUpdated,
}) => {
  if (isLoading) {
    return (
      <div className="text-center py-12 text-gray-500">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-500 border-t-transparent mb-2"></div>
        <p className="text-sm">Chargement de la liste des soins...</p>
      </div>
    );
  }

  if (soins.length === 0) {
    return (
      <div className="text-center py-12 bg-white border border-dashed rounded-lg text-gray-500">
        <p className="font-medium">Aucun soin planifié pour cette date.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {soins.map((soin) => (
        <CareItemCard
          key={soin.idSoin}
          soin={soin}
          onCareUpdated={onCareUpdated}
        />
      ))}
    </div>
  );
};
