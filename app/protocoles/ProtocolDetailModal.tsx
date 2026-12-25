"use client";
import React, { useEffect, useState } from "react";
import { ProtocoleDetail } from "./protocoles";

interface ProtocolDetailModalProps {
  protocolId: number | null;
  onClose: () => void;
}

export const ProtocolDetailModal: React.FC<ProtocolDetailModalProps> = ({
  protocolId,
  onClose,
}) => {
  const [protocole, setProtocole] = useState<ProtocoleDetail | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!protocolId) {
      return;
    }

    const controller = new AbortController();

    const fetchProtocolDetail = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/protocoles/${protocolId}`, {
          signal: controller.signal,
        });
        const result = await response.json();

        if (result.success) {
          setProtocole(result.data);
        } else {
          setError(result.error || "Erreur lors du chargement du protocole.");
        }
      } catch (err: unknown) {
        // Typage sécurisé sans utiliser 'any'
        if (err instanceof Error) {
          if (err.name !== "AbortError") {
            console.error(err);
            setError("Erreur réseau lors de la récupération des détails.");
          }
        } else {
          console.error("Erreur inconnue:", err);
          setError("Une erreur inattendue est survenue.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchProtocolDetail();

    return () => {
      controller.abort();
    };
  }, [protocolId]);

  if (!protocolId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white w-full max-w-3xl rounded-xl shadow-xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* En-tête de la modale */}
        <div className="p-5 border-b border-gray-200 flex items-start justify-between bg-gray-50">
          <div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-blue-100 text-blue-800 rounded-full">
              {protocole?.categorie?.nomCategorie || "Protocole de soin"}
            </span>
            <h2 className="text-xl font-bold text-gray-900 mt-2">
              {loading ? "Chargement en cours..." : protocole?.titre}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-700 text-2xl font-bold p-1 rounded border border-transparent hover:bg-gray-200"
          >
            &times;
          </button>
        </div>

        {/* Corps de la modale */}
        <div className="p-6 overflow-y-auto flex-1">
          {loading && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-sm text-gray-500 mt-3">
                Récupération de la fiche officielle...
              </p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm">
              {error}
            </div>
          )}

          {!loading && !error && protocole && (
            <div className="prose max-w-none">
              {protocole.descriptionCourte && (
                <p className="text-gray-600 italic bg-blue-50/50 p-3 rounded-lg border-l-4 border-blue-500 mb-6">
                  {protocole.descriptionCourte}
                </p>
              )}

              {/* Rendu du contenu HTML */}
              <div
                className="text-gray-800 leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: protocole.contenuHtml }}
              />
            </div>
          )}
        </div>

        {/* Pied de la modale */}
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex justify-between items-center">
          <span className="text-xs text-gray-500">
            {protocole?.misAJourLe &&
              `Dernière révision le ${new Date(protocole.misAJourLe).toLocaleDateString("fr-FR")}`}
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-800 text-white rounded-md text-sm font-medium hover:bg-gray-900 transition-colors"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};
