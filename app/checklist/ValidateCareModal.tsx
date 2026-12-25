"use client";
import React, { useState } from "react";

interface ValidateCareModalProps {
  idSoin: number;
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const ValidateCareModal: React.FC<ValidateCareModalProps> = ({
  idSoin,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [remarque, setRemarque] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // ID du soignant connecté (à remplacer par le contexte d'auth/session)
    const idSoignant = 1;

    try {
      const response = await fetch("/checklist/validation", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idSoin, idSoignant, remarque }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Erreur lors de la validation");
      }

      setRemarque("");
      onSuccess();
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 max-w-md w-full shadow-xl">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Valider le soin #{idSoin}
        </h3>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Remarque / Observation (optionnel)
            </label>
            <textarea
              value={remarque}
              onChange={(e) => setRemarque(e.target.value)}
              placeholder="Ex: Soin bien toléré par le patient..."
              className="w-full border rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 border rounded-md text-sm text-gray-600 hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-emerald-600 text-white rounded-md text-sm font-medium hover:bg-emerald-700 disabled:opacity-50"
            >
              {isSubmitting ? "Validation..." : "Confirmer le soin"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
