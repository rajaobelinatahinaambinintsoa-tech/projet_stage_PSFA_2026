"use client";
import React from "react";
import { Categorie } from "./protocoles";

interface ProtocolCategoryListProps {
  categories: Categorie[];
  selectedCategoryId: number | null;
  onSelectCategory: (id: number | null) => void;
}

export const ProtocolCategoryList: React.FC<ProtocolCategoryListProps> = ({
  categories,
  selectedCategoryId,
  onSelectCategory,
}) => {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
      <button
        onClick={() => onSelectCategory(null)}
        className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
          selectedCategoryId === null
            ? "bg-blue-600 text-white shadow-sm"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }`}
      >
        Toutes les catégories
      </button>

      {categories.map((cat) => {
        const isSelected = selectedCategoryId === cat.idCategorie;
        return (
          <button
            key={cat.idCategorie}
            onClick={() =>
              onSelectCategory(isSelected ? null : cat.idCategorie)
            }
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              isSelected
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat.nomCategorie}
          </button>
        );
      })}
    </div>
  );
};
