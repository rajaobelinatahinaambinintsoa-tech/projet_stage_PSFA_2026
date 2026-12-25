import React from "react";
import { PatientInfo, DarData } from "./dar";
import { PdfButton } from "./PdfButton";

interface DarPreviewProps {
  patient: PatientInfo;
  darData: DarData;
}

export const DarPreview: React.FC<DarPreviewProps> = ({ patient, darData }) => {
  return (
    <div
      className="dar-preview"
      style={{
        marginTop: "1.5rem",
        padding: "1rem",
        backgroundColor: "#f8fafc",
        borderRadius: "6px",
        border: "1px solid #e2e8f0",
      }}
    >
      <h4 style={{ margin: "0 0 0.75rem 0", color: "#1a365d" }}>
        Aperçu de la fiche de transmission
      </h4>

      <div
        style={{
          backgroundColor: "#ffffff",
          padding: "1rem",
          borderRadius: "4px",
          border: "1px solid #cbd5e1",
          fontSize: "0.9rem",
        }}
      >
        <div
          style={{
            fontWeight: "bold",
            marginBottom: "0.5rem",
            color: "#334155",
          }}
        >
          PATIENT : {patient.nom || "---"}{" "}
          {patient.chambre ? `(Ch. ${patient.chambre})` : ""}
        </div>
        <div style={{ color: "#c53030", marginBottom: "0.4rem" }}>
          <strong>D :</strong>{" "}
          {darData.donnees || (
            <span style={{ color: "#94a3b8" }}>Non renseigné</span>
          )}
        </div>
        <div style={{ color: "#dd6b20", marginBottom: "0.4rem" }}>
          <strong>A :</strong>{" "}
          {darData.actions || (
            <span style={{ color: "#94a3b8" }}>Non renseigné</span>
          )}
        </div>
        <div style={{ color: "#2f855a" }}>
          <strong>R :</strong>{" "}
          {darData.resultats || (
            <span style={{ color: "#94a3b8" }}>Non renseigné</span>
          )}
        </div>
      </div>

      <div style={{ marginTop: "1rem", textAlign: "right" }}>
        <PdfButton patient={patient} darData={darData} />
      </div>
    </div>
  );
};
