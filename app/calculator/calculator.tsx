export type ToolType = "infusion" | "glasgow";

export interface InfusionInputs {
  volumeMl: number;
  dureeHeures: number;
}

export interface GlasgowInputs {
  yeux: number;
  verbale: number;
  moteur: number;
}
