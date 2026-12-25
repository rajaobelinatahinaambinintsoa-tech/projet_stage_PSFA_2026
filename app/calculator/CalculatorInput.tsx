import React from "react";

interface CalculatorInputProps {
  label: string;
  value: number | "";
  onChange: (value: number) => void;
  min?: number;
  step?: number;
  unit?: string;
}

export const CalculatorInput: React.FC<CalculatorInputProps> = ({
  label,
  value,
  onChange,
  min = 0,
  step = 1,
  unit,
}) => {
  return (
    <div
      style={{ marginBottom: "12px", display: "flex", flexDirection: "column" }}
    >
      <label style={{ fontWeight: 600, marginBottom: "4px" }}>{label}</label>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <input
          type="number"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
          style={{
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            flex: 1,
          }}
        />
        {unit && <span>{unit}</span>}
      </div>
    </div>
  );
};
