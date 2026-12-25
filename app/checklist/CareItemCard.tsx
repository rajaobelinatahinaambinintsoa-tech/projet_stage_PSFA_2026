"use client";
import React, { useState } from "react";
import { Soin } from "./care";
import { CareStatusBadge } from "./CareStatusBadge";
import { ValidateCareModal } from "./ValidateCareModal";

interface CareItemCardProps {
  soin: Soin;
  onCareUpdated: () => void;
}

export const CareItemCard: React.FC<CareItemCardProps> = ({
  soin,
  onCareUpdated,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const heureFormatted = new Date(soin.heurePrevue).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-lg text-blue-600">
              {heureFormatted}
            </span>
            <span className="text-sm font-medium text-gray-500">
              Ch. {soin.patient.numeroChambre} — {soin.patient.prenom}{" "}
              {soin.patient.nom}
            </span>
          </div>
          <h4 className="font-bold text-gray-800 text-base">
            {soin.libelleActe}
          </h4>
          {soin.consigne && (
            <p className="text-sm text-gray-600 mt-1 italic">
              Consigne : {soin.consigne}
            </p>
          )}
        </div>
        <CareStatusBadge statut={soin.statut} />
      </div>

      {soin.statut === "EFFECTUE" && soin.validation && (
        <div className="mt-3 pt-3 border-t text-xs text-gray-500 flex flex-wrap justify-between gap-1">
          <span>
            Effectué par :{" "}
            <strong>
              {soin.validation.soignant
                ? `${soin.validation.soignant.prenom} ${soin.validation.soignant.nom}`
                : `Soignant #${soin.validation.idSoignant}`}
            </strong>
          </span>
          {soin.validation.remarque && (
            <span className="w-full text-gray-600 mt-1">
              « {soin.validation.remarque} »
            </span>
          )}
        </div>
      )}

      {soin.statut === "A_FAIRE" && (
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded transition-colors"
          >
            Valider le soin
          </button>
        </div>
      )}

      <ValidateCareModal
        idSoin={soin.idSoin}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={onCareUpdated}
      />
    </div>
  );
};
