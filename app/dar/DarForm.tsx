import React from "react";
import { DarData } from "./dar";
import { DarInputField } from "./DarInputField";

interface DarFormProps {
  darData: DarData;
  onChange: (updatedData: DarData) => void;
}

export const DarForm: React.FC<DarFormProps> = ({ darData, onChange }) => {
  const handleChangeField = (field: keyof DarData, value: string) => {
    onChange({
      ...darData,
      [field]: value,
    });
  };

  return (
    <div className="dar-form">
      <DarInputField
        label="D — Données (Observations, constantes, plaintes)"
        value={darData.donnees}
        onChange={(val) => handleChangeField("donnees", val)}
        placeholder="Ex: Patient alité signalant une douleur abdominale évaluée à 6/10. TA: 130/80..."
        accentColor="#d32f2f"
      />
      <DarInputField
        label="A — Actions (Soins réalisés, traitements administrés)"
        value={darData.actions}
        onChange={(val) => handleChangeField("actions", val)}
        placeholder="Ex: Administration de Paracétamol 1g IV sur prescription. Pose d'une vessie de glace..."
        accentColor="#f57c00"
      />
      <DarInputField
        label="R — Résultats (Évolution constatée, réévaluation)"
        value={darData.resultats}
        onChange={(val) => handleChangeField("resultats", val)}
        placeholder="Ex: Douleur réévaluée à 2/10 après 45 min. Patient apaisé..."
        accentColor="#388e3c"
      />
    </div>
  );
};
