"use client";
import React from "react";

interface DateFilterBarProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
}

export const DateFilterBar: React.FC<DateFilterBarProps> = ({
  selectedDate,
  onDateChange,
}) => {
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="bg-white border rounded-lg p-3 flex flex-wrap items-center justify-between gap-3 mb-6">
      <div className="flex items-center gap-2">
        <label
          htmlFor="date-select"
          className="text-sm font-medium text-gray-700"
        >
          Date :
        </label>
        <input
          id="date-select"
          type="date"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          className="border rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        onClick={() => onDateChange(today)}
        className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors ${
          selectedDate === today
            ? "bg-blue-50 text-blue-600 border-blue-200"
            : "hover:bg-gray-50 text-gray-600"
        }`}
      >
        Aujourd&apos;hui
      </button>
    </div>
  );
};
