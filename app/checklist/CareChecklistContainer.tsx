"use client";
import React, { useState, useEffect } from "react";
import { Soin } from "./care"; // Ajustez le chemin selon votre fichier de types
import { DateFilterBar } from "./DateFilterBar";
import { CareList } from "./CareList";

export const CareChecklistContainer: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split("T")[0],
  );
  const [soins, setSoins] = useState<Soin[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // État déclencheur pour rafraîchir la liste après la validation d'un soin
  const [refreshIndex, setRefreshIndex] = useState<number>(0);

  const triggerRefresh = () => {
    setRefreshIndex((prev) => prev + 1);
  };

  useEffect(() => {
    let isMounted = true;

    const fetchSoins = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch(`/checklist?date=${selectedDate}`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Erreur lors du chargement des soins");
        }

        if (isMounted) {
          setSoins(data.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Une erreur est survenue",
          );
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchSoins();

    return () => {
      isMounted = false;
    };
  }, [selectedDate, refreshIndex]);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Checklist des Soins du Jour
        </h1>
        <p className="text-sm text-gray-500">
          Suivi et validation en temps réel des actes de soin de la
          polyclinique.
        </p>
      </header>

      <DateFilterBar
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      <CareList
        soins={soins}
        isLoading={isLoading}
        onCareUpdated={triggerRefresh}
      />
    </div>
  );
};
