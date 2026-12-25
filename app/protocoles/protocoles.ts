export interface Categorie {
  idCategorie: number;
  nomCategorie: string;
}

// Protocole tel que renvoyé dans la liste (sans le contenu HTML lourd)
export interface ProtocoleSommaire {
  idProtocole: number;
  idCategorie: number | null;
  titre: string;
  descriptionCourte: string | null;
  motsCles: string | null;
  misAJourLe: string;
  categorie?: Categorie | null;
}

// Protocole complet renvoyé lors de la consultation individuelle
export interface ProtocoleDetail extends ProtocoleSommaire {
  contenuHtml: string;
}
