"use client";
import React, { useState } from "react";
import { GlasgowInputs } from "./calculator";
import { ScaleSelectorGroup } from "./ScaleSelectorGroup";
import { ResultDisplay } from "./ResultDisplay";

export const GlasgowScaleCalculator: React.FC = () => {
  const [scores, setScores] = useState<GlasgowInputs>({
    yeux: 4,
    verbale: 5,
    moteur: 6,
  });

  const totalScore = scores.yeux + scores.verbale + scores.moteur;

  const getInterpretation = (): {
    severity: "normal" | "warning" | "danger";
    text: string;
  } => {
    if (totalScore <= 8)
      return { severity: "danger", text: "Coma sévère (Nécessite intubation)" };
    if (totalScore <= 12)
      return {
        severity: "warning",
        text: "Altération modérée de la conscience",
      };
    return { severity: "normal", text: "Conscience normale" };
  };

  const interpretation = getInterpretation();

  return (
    <div>
      <h3>Score de Glasgow (GCS)</h3>
      <ScaleSelectorGroup
        title="Ouverture des yeux (Y)"
        selectedValue={scores.yeux}
        onChange={(val) => setScores((prev) => ({ ...prev, yeux: val }))}
        options={[
          { value: 1, label: "Nulle" },
          { value: 2, label: "À la douleur" },
          { value: 3, label: "À la demande" },
          { value: 4, label: "Spontanée" },
        ]}
      />
      <ScaleSelectorGroup
        title="Réponse verbale (V)"
        selectedValue={scores.verbale}
        onChange={(val) => setScores((prev) => ({ ...prev, verbale: val }))}
        options={[
          { value: 1, label: "Nulle" },
          { value: 2, label: "Sons incompréhensibles" },
          { value: 3, label: "Mots inappropriés" },
          { value: 4, label: "Confuse" },
          { value: 5, label: "Orientée" },
        ]}
      />
      <ScaleSelectorGroup
        title="Réponse moteur (M)"
        selectedValue={scores.moteur}
        onChange={(val) => setScores((prev) => ({ ...prev, moteur: val }))}
        options={[
          { value: 1, label: "Nulle" },
          { value: 2, label: "Extension stéréotypée (Décérébration)" },
          { value: 3, label: "Flexion stéréotypée (Décortication)" },
          { value: 4, label: "Évitement non adapté" },
          { value: 5, label: "Orientée / Localise la douleur" },
          { value: 6, label: "Obéit aux ordres" },
        ]}
      />
      <ResultDisplay
        result={totalScore}
        unit="/ 15"
        severity={interpretation.severity}
        interpretation={interpretation.text}
      />
    </div>
  );
};
