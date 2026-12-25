import {
  pgTable,
  serial,
  varchar,
  text,
  timestamp,
  integer,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ============================================================================
// ÉNUMÉRATIONS (ENUMS)
// ============================================================================
export const statutEnum = pgEnum("statut", ["A_FAIRE", "EFFECTUE", "ANNULE"]);
export const roleEnum = pgEnum("role", [
  "infirmier",
  "aide_soignant",
  "medecin",
]);

// ============================================================================
// TABLES : UTILISATEURS & PATIENTS
// ============================================================================
export const soignants = pgTable("soignants", {
  idSoignant: serial("id_soignant").primaryKey(),
  nom: varchar("nom", { length: 50 }).notNull(),
  prenom: varchar("prenom", { length: 50 }).notNull(),
  role: roleEnum("role").notNull(),
  email: varchar("email", { length: 100 }).notNull().unique(),
  motDePasseHash: varchar("mot_de_passe_hash", { length: 255 }).notNull(),
  creeLe: timestamp("cree_le").defaultNow().notNull(),
});

export const patients = pgTable("patients", {
  idPatient: serial("id_patient").primaryKey(),
  nom: varchar("nom", { length: 50 }).notNull(),
  prenom: varchar("prenom", { length: 50 }).notNull(),
  numeroChambre: varchar("numero_chambre", { length: 10 }).notNull(),
  dateNaissance: timestamp("date_naissance").notNull(),
});

// ============================================================================
// TABLES : FONCTIONNALITÉ 1 (CHECKLIST DES SOINS)
// ============================================================================
export const soins = pgTable("soins", {
  idSoin: serial("id_soin").primaryKey(),
  idPatient: integer("id_patient")
    .notNull()
    .references(() => patients.idPatient, { onDelete: "cascade" }),
  libelleActe: varchar("libelle_acte", { length: 150 }).notNull(),
  consigne: text("consigne"),
  heurePrevue: timestamp("heure_prevue").notNull(),
  statut: statutEnum("statut").default("A_FAIRE").notNull(),
});

export const validationsSoins = pgTable("validations_soins", {
  idValidation: serial("id_validation").primaryKey(),
  idSoin: integer("id_soin")
    .notNull()
    .unique()
    .references(() => soins.idSoin, { onDelete: "cascade" }),
  idSoignant: integer("id_soignant")
    .notNull()
    .references(() => soignants.idSoignant),
  valideLe: timestamp("valide_le").defaultNow().notNull(),
  remarque: text("remarque"),
});

// ============================================================================
// TABLES : FONCTIONNALITÉ 2 (AIDE-MÉMOIRE DES PROTOCOLES)
// ============================================================================
export const categoriesProtocoles = pgTable("categories_protocoles", {
  idCategorie: serial("id_categorie").primaryKey(),
  nomCategorie: varchar("nom_categorie", { length: 50 }).notNull(),
});

export const protocoles = pgTable("protocoles", {
  idProtocole: serial("id_protocole").primaryKey(),
  idCategorie: integer("id_categorie").references(
    () => categoriesProtocoles.idCategorie,
    {
      onDelete: "set null",
    },
  ),
  titre: varchar("titre", { length: 150 }).notNull(),
  descriptionCourte: text("description_courte"),
  contenuHtml: text("contenu_html").notNull(),
  motsCles: varchar("mots_cles", { length: 255 }),
  misAJourLe: timestamp("mis_a_jour_le").defaultNow().notNull(),
});

// ============================================================================
// RELATIONS DRIZZLE
// ============================================================================
export const soinsRelations = relations(soins, ({ one }) => ({
  patient: one(patients, {
    fields: [soins.idPatient],
    references: [patients.idPatient],
  }),
  validation: one(validationsSoins, {
    fields: [soins.idSoin],
    references: [validationsSoins.idSoin],
  }),
}));

export const validationsSoinsRelations = relations(
  validationsSoins,
  ({ one }) => ({
    soignant: one(soignants, {
      fields: [validationsSoins.idSoignant],
      references: [soignants.idSoignant],
    }),
  }),
);

export const categoriesProtocolesRelations = relations(
  categoriesProtocoles,
  ({ many }) => ({
    protocoles: many(protocoles),
  }),
);

export const protocolesRelations = relations(protocoles, ({ one }) => ({
  categorie: one(categoriesProtocoles, {
    fields: [protocoles.idCategorie],
    references: [categoriesProtocoles.idCategorie],
  }),
}));
