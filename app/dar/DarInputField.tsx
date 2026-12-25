import React from "react";

interface DarInputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  accentColor: string;
}

export const DarInputField: React.FC<DarInputFieldProps> = ({
  label,
  value,
  onChange,
  placeholder,
  accentColor,
}) => {
  return (
    <div className="dar-input-field" style={{ marginBottom: "1rem" }}>
      <label
        style={{
          display: "block",
          fontWeight: "bold",
          color: accentColor,
          marginBottom: "0.25rem",
        }}
      >
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        style={{
          width: "100%",
          padding: "0.5rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
          fontFamily: "inherit",
          fontSize: "0.9rem",
          resize: "vertical",
        }}
      />
    </div>
  );
};
