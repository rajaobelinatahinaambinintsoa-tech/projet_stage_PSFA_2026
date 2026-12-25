import React from "react";
import jsPDF from "jspdf";
import { PatientInfo, DarData } from "./dar";

interface PdfButtonProps {
  patient: PatientInfo;
  darData: DarData;
}

export const PdfButton: React.FC<PdfButtonProps> = ({ patient, darData }) => {
  const isFormEmpty =
    !darData.donnees && !darData.actions && !darData.resultats;

  const generatePDF = () => {
    // 1. Initialiser le document PDF (Format A4, portrait)
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
    });

    const now = new Date();
    const dateStr = now.toLocaleDateString("fr-FR");
    const timeStr = now.toLocaleTimeString("fr-FR", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // 2. En-tête du document
    doc.setFillColor(26, 54, 93); // Bleu foncé médical (#1a365d)
    doc.rect(0, 0, 210, 28, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(16);
    doc.text("TRANSMISSION CIBLÉE (D.A.R.)", 105, 12, { align: "center" });

    doc.setFont("Helvetica", "normal");
    doc.setFontSize(9);
    doc.text("Polyclinique — Fiche de Transmission de Soins", 105, 19, {
      align: "center",
    });

    // 3. Cadre Patient
    doc.setFillColor(245, 247, 250);
    doc.rect(15, 36, 180, 18, "F");
    doc.setDrawColor(200, 210, 220);
    doc.rect(15, 36, 180, 18, "S");

    doc.setTextColor(40, 40, 40);
    doc.setFontSize(10);
    doc.setFont("Helvetica", "bold");
    doc.text(`Patient : `, 20, 47);
    doc.setFont("Helvetica", "normal");
    doc.text(patient.nom || "Non spécifié", 38, 47);

    doc.setFont("Helvetica", "bold");
    doc.text(`Chambre : `, 140, 47);
    doc.setFont("Helvetica", "normal");
    doc.text(patient.chambre || "N/A", 160, 47);

    // 4. Section D — Données
    let yPos = 65;

    doc.setFillColor(197, 48, 48); // Rouge accent (#c53030)
    doc.rect(15, yPos, 4, 12, "F");
    doc.setTextColor(197, 48, 48);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text("D — DONNÉES (Observations, constantes, plaintes)", 22, yPos + 8);

    yPos += 15;
    doc.setTextColor(50, 50, 50);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    const dLines = doc.splitTextToSize(
      darData.donnees || "Aucune donnée saisie.",
      175,
    );
    doc.text(dLines, 20, yPos);
    yPos += dLines.length * 5 + 12;

    // 5. Section A — Actions
    doc.setFillColor(221, 107, 32); // Orange accent (#dd6b20)
    doc.rect(15, yPos, 4, 12, "F");
    doc.setTextColor(221, 107, 32);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text(
      "A — ACTIONS (Soins réalisés, traitements administrés)",
      22,
      yPos + 8,
    );

    yPos += 15;
    doc.setTextColor(50, 50, 50);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    const aLines = doc.splitTextToSize(
      darData.actions || "Aucune action saisie.",
      175,
    );
    doc.text(aLines, 20, yPos);
    yPos += aLines.length * 5 + 12;

    // 6. Section R — Résultats
    doc.setFillColor(47, 133, 90); // Vert accent (#2f855a)
    doc.rect(15, yPos, 4, 12, "F");
    doc.setTextColor(47, 133, 90);
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(11);
    doc.text("R — RÉSULTATS (Évolution, réévaluation)", 22, yPos + 8);

    yPos += 15;
    doc.setTextColor(50, 50, 50);
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(10);
    const rLines = doc.splitTextToSize(
      darData.resultats || "Aucun résultat saisi.",
      175,
    );
    doc.text(rLines, 20, yPos);

    // 7. Pied de page
    doc.setDrawColor(220, 225, 230);
    doc.line(15, 275, 195, 275);
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text(
      `Généré le ${dateStr} à ${timeStr} — Document confidentiel de soins`,
      105,
      281,
      { align: "center" },
    );

    // 8. Téléchargement du fichier
    const fileName = `Transmission_DAR_${patient.nom ? patient.nom.replace(/\s+/g, "_") : "Patient"}_${dateStr.replace(/\//g, "-")}.pdf`;
    doc.save(fileName);
  };

  return (
    <button
      onClick={generatePDF}
      disabled={isFormEmpty}
      style={{
        backgroundColor: isFormEmpty ? "#9e9e9e" : "#2e7d32",
        color: "#ffffff",
        border: "none",
        padding: "0.65rem 1.3rem",
        borderRadius: "4px",
        cursor: isFormEmpty ? "not-allowed" : "pointer",
        fontWeight: "bold",
        fontSize: "0.9rem",
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        boxShadow: isFormEmpty ? "none" : "0 2px 4px rgba(0,0,0,0.15)",
        transition: "background-color 0.2s ease",
      }}
    >
      📄 Télécharger le PDF DAR
    </button>
  );
};
