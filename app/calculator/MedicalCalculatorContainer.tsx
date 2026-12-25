"use client";
import React, { useState } from "react";
import { ToolType } from "./calculator";
import { ToolSelector } from "./ToolSelector";
import { InfusionRateCalculator } from "./InfusionRateCalculator";
import { GlasgowScaleCalculator } from "./GlasgowScaleCalculator";

export const MedicalCalculatorContainer: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolType>("infusion");

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "0 auto",
        padding: "20px",
        backgroundColor: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{ textAlign: "center", marginBottom: "16px", color: "#1976d2" }}
      >
        Outils & Calculateurs Médicaux
      </h2>

      <ToolSelector activeTool={activeTool} onSelectTool={setActiveTool} />

      <div style={{ marginTop: "16px" }}>
        {activeTool === "infusion" && <InfusionRateCalculator />}
        {activeTool === "glasgow" && <GlasgowScaleCalculator />}
      </div>
    </div>
  );
};
