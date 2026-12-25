export type StatutSoin = "A_FAIRE" | "EFFECTUE" | "ANNULE";

export interface Patient {
  idPatient: number;
  nom: string;
  prenom: string;
  numeroChambre: string;
}

export interface Soignant {
  idSoignant: number;
  nom: string;
  prenom: string;
  role: string;
}

export interface ValidationSoin {
  idValidation: number;
  idSoin: number;
  idSoignant: number;
  valideLe: string;
  remarque?: string | null;
  soignant?: Soignant;
}

export interface Soin {
  idSoin: number;
  idPatient: number;
  libelleActe: string;
  consigne?: string | null;
  heurePrevue: string;
  statut: StatutSoin;
  patient: Patient;
  validation?: ValidationSoin | null;
}
