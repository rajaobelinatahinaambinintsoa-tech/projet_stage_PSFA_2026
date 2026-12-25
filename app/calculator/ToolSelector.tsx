import React from "react";
import { ToolType } from "./calculator";

interface ToolSelectorProps {
  activeTool: ToolType;
  onSelectTool: (tool: ToolType) => void;
}

export const ToolSelector: React.FC<ToolSelectorProps> = ({
  activeTool,
  onSelectTool,
}) => {
  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
      <button
        onClick={() => onSelectTool("infusion")}
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: activeTool === "infusion" ? "#1976d2" : "#e0e0e0",
          color: activeTool === "infusion" ? "#fff" : "#333",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Débit de Perfusion
      </button>
      <button
        onClick={() => onSelectTool("glasgow")}
        style={{
          flex: 1,
          padding: "10px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: activeTool === "glasgow" ? "#1976d2" : "#e0e0e0",
          color: activeTool === "glasgow" ? "#fff" : "#333",
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        Score de Glasgow
      </button>
    </div>
  );
};
