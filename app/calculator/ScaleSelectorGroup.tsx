import React from "react";

interface Option {
  label: string;
  value: number;
}

interface ScaleSelectorGroupProps {
  title: string;
  options: Option[];
  selectedValue: number;
  onChange: (value: number) => void;
}

export const ScaleSelectorGroup: React.FC<ScaleSelectorGroupProps> = ({
  title,
  options,
  selectedValue,
  onChange,
}) => {
  return (
    <div style={{ marginBottom: "16px" }}>
      <h4 style={{ margin: "0 0 8px 0" }}>{title}</h4>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {options.map((option) => (
          <label
            key={option.value}
            style={{
              padding: "8px 12px",
              borderRadius: "4px",
              border: "1px solid #ddd",
              backgroundColor:
                selectedValue === option.value ? "#e3f2fd" : "#fff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <input
              type="radio"
              name={title}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={() => onChange(option.value)}
            />
            {option.value} pt(s) - {option.label}
          </label>
        ))}
      </div>
    </div>
  );
};
