"use client";
import React, { useState } from "react";
import { InfusionInputs } from "./calculator";
import { CalculatorInput } from "./CalculatorInput";
import { ResultDisplay } from "./ResultDisplay";

export const InfusionRateCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<InfusionInputs>({
    volumeMl: 500,
    dureeHeures: 4,
  });

  // Calcul du débit : (Volume en ml * 20 gouttes/ml) / (Durée en heures * 60 minutes)
  const calculateRate = (): number => {
    if (inputs.volumeMl <= 0 || inputs.dureeHeures <= 0) return 0;
    return Math.round((inputs.volumeMl * 20) / (inputs.dureeHeures * 60));
  };

  return (
    <div>
      <h3>Calcul de Débit de Perfusion</h3>
      <CalculatorInput
        label="Volume de la solution"
        value={inputs.volumeMl}
        onChange={(val) => setInputs((prev) => ({ ...prev, volumeMl: val }))}
        unit="ml"
      />
      <CalculatorInput
        label="Durée d'administration"
        value={inputs.dureeHeures}
        onChange={(val) => setInputs((prev) => ({ ...prev, dureeHeures: val }))}
        unit="heures"
        step={0.5}
      />
      <ResultDisplay result={calculateRate()} unit="gouttes / min" />
    </div>
  );
};
