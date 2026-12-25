"use client";
import React, { useState, useEffect } from "react";

interface ProtocolSearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const ProtocolSearchBar: React.FC<ProtocolSearchBarProps> = ({
  searchQuery,
  onSearchChange,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>(searchQuery);
  const [prevSearchQuery, setPrevSearchQuery] = useState<string>(searchQuery);

  // Synchronisation recommandée par React : ajustement de l'état pendant le rendu si la prop change
  if (searchQuery !== prevSearchQuery) {
    setPrevSearchQuery(searchQuery);
    setSearchTerm(searchQuery);
  }

  // Debounce de 300ms pour déclencher la recherche parent après la saisie
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange(searchTerm);
    }, 300);

    return () => clearTimeout(handler);
  }, [searchTerm, onSearchChange]);

  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg
          className="h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Rechercher un protocole (ex: pansement, sondage, insuline...)"
        className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-xl shadow-sm bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm transition-all"
      />
      {searchTerm && (
        <button
          type="button"
          onClick={() => setSearchTerm("")}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
        >
          &times;
        </button>
      )}
    </div>
  );
};
