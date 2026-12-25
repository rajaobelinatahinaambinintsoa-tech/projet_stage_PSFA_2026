"use client";
import React, { useState } from "react";
import { PatientInfo, DarData } from "./dar";
import { PatientInfoBar } from "./PatientInfoBar";
import { DarForm } from "./DarForm";
import { DarPreview } from "./DarPreview";

export const DarGeneratorContainer: React.FC = () => {
  const [patient, setPatient] = useState<PatientInfo>({
    nom: "",
    chambre: "",
  });

  const [darData, setDarData] = useState<DarData>({
    donnees: "",
    actions: "",
    resultats: "",
  });

  const handleReset = () => {
    setPatient({ nom: "", chambre: "" });
    setDarData({ donnees: "", actions: "", resultats: "" });
  };

  return (
    <div
      className="dar-generator-container"
      style={{
        maxWidth: "700px",
        margin: "0 auto",
        padding: "1.5rem",
        backgroundColor: "#ffffff",
        borderRadius: "8px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
        }}
      >
        <h2 style={{ margin: 0, color: "#333" }}>
          Générateur de Transmissions DAR
        </h2>
        <button
          onClick={handleReset}
          style={{
            background: "none",
            border: "none",
            color: "#d32f2f",
            cursor: "pointer",
            fontSize: "0.85rem",
            textDecoration: "underline",
          }}
        >
          Réinitialiser
        </button>
      </div>

      {/* Hiérarchie des sous-composants */}
      <PatientInfoBar patient={patient} onChange={setPatient} />
      <DarForm darData={darData} onChange={setDarData} />
      <DarPreview patient={patient} darData={darData} />
    </div>
  );
};
