import React from "react";
import { PatientInfo } from "./dar";

interface PatientInfoBarProps {
  patient: PatientInfo;
  onChange: (updatedPatient: PatientInfo) => void;
}

export const PatientInfoBar: React.FC<PatientInfoBarProps> = ({
  patient,
  onChange,
}) => {
  return (
    <div
      className="patient-info-bar"
      style={{
        display: "flex",
        gap: "1rem",
        padding: "0.75rem",
        backgroundColor: "#f5f5f5",
        borderRadius: "6px",
        marginBottom: "1rem",
      }}
    >
      <div style={{ flex: 2 }}>
        <label style={{ fontSize: "0.8rem", fontWeight: "bold" }}>
          Nom / Identifiant Patient :
        </label>
        <input
          type="text"
          value={patient.nom}
          onChange={(e) => onChange({ ...patient, nom: e.target.value })}
          placeholder="Ex: M. Jean DUPONT"
          style={{
            width: "100%",
            padding: "0.4rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>
      <div style={{ flex: 1 }}>
        <label style={{ fontSize: "0.8rem", fontWeight: "bold" }}>
          Chambre :
        </label>
        <input
          type="text"
          value={patient.chambre}
          onChange={(e) => onChange({ ...patient, chambre: e.target.value })}
          placeholder="Ex: 104-B"
          style={{
            width: "100%",
            padding: "0.4rem",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
      </div>
    </div>
  );
};
