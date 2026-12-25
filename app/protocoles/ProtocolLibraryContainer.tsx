"use client";
import React, { useState, useEffect } from "react";
import { ProtocoleSommaire, Categorie } from "./protocoles";
import { ProtocolSearchBar } from "./ProtocolSearchBar";
import { ProtocolCategoryList } from "./ProtocolCategoryList";
import { ProtocolList } from "./ProtocolList";
import { ProtocolDetailModal } from "./ProtocolDetailModal";

interface ProtocolLibraryContainerProps {
  initialCategories?: Categorie[];
}

export const ProtocolLibraryContainer: React.FC<
  ProtocolLibraryContainerProps
> = ({ initialCategories = [] }) => {
  const [protocoles, setProtocoles] = useState<ProtocoleSommaire[]>([]);
  const [categories] = useState<Categorie[]>(initialCategories);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(
    null,
  );
  const [selectedProtocolId, setSelectedProtocolId] = useState<number | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isSubscribed = true;

    const loadProtocoles = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams();
        if (searchQuery) params.append("search", searchQuery);
        if (selectedCategoryId !== null)
          params.append("categorie", selectedCategoryId.toString());

        const response = await fetch(`/api/protocoles?${params.toString()}`);
        const result = await response.json();

        if (isSubscribed) {
          if (result.success) {
            setProtocoles(result.data);
          } else {
            setError(
              result.error || "Erreur lors de la récupération des protocoles.",
            );
          }
        }
      } catch (err: unknown) {
        if (isSubscribed) {
          console.error(err);
          setError("Impossible de communiquer avec le serveur.");
        }
      } finally {
        if (isSubscribed) {
          setIsLoading(false);
        }
      }
    };

    loadProtocoles();

    return () => {
      isSubscribed = false;
    };
  }, [searchQuery, selectedCategoryId]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* En-tête de la page */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Aide-mémoire des protocoles de soin
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Consultez et recherchez rapidement les fiches techniques et protocoles
          officiels de l&apos;établissement.
        </p>
      </div>

      {/* Zone de filtres et recherche */}
      <div className="space-y-4 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
        <ProtocolSearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {categories.length > 0 && (
          <ProtocolCategoryList
            categories={categories}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
          />
        )}
      </div>

      {/* Message d'erreur réseau / serveur */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      {/* Grille / Liste des protocoles */}
      <ProtocolList
        protocoles={protocoles}
        isLoading={isLoading}
        onSelectProtocol={(id) => setSelectedProtocolId(id)}
      />

      {/* Modale de vue détaillée */}
      <ProtocolDetailModal
        protocolId={selectedProtocolId}
        onClose={() => setSelectedProtocolId(null)}
      />
    </div>
  );
};
