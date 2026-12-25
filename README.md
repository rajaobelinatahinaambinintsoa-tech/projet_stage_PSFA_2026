# Assistance aux actes de soins — Étude de cas (Stage Master ILSI)

Application web d’assistance aux actes de soins conçue pour centraliser l’organisation, la validation et la traçabilité du travail infirmier (stage de fin d’études, PSFA — Antananarivo, juin–octobre 2026).

> Note de confidentialité : les données affichées et exemples de ce dépôt sont strictement fictifs/anonymisés. Aucune donnée patient ni secret d’exploitation n’est publié.

## Fonctionnalités principales
- Centralisation et validation des actes de soins.
- Automatisation de la génération des fiches **DAR** (Données, Actions, Résultats).
- Intégration de protocoles et calculateurs cliniques pour fiabiliser les saisies.

## Stack technique
- **Front-end / Full-stack :** React, Next.js, TypeScript
- **Base de données & ORM :** PostgreSQL, DrizzleORM
- **Méthodologie :** Processus Unifié (PU)

## Architecture
Architecture modulaire par fonctionnalités (*Feature-based*) avec séparation explicite entre présentation, logique métier et accès aux données (*Repository* via DrizzleORM) :

```text
[UI React / Next.js] -> [Couche API / Contrôle] -> [Couche Métier] -> [Repository (DrizzleORM)] -> [PostgreSQL]
```

## Architecture & structure du projet

Application Next.js (App Router) organisée **par fonctionnalités (*Feature-based*)**, avec une séparation entre l’interface, les routes API et la couche d’accès aux données (PostgreSQL via DrizzleORM) :

```text
app/
├── api/
│   └── protocoles/[id]/route.ts   # API REST pour un protocole spécifique
├── calculator/                    # Calculateurs cliniques embarqués
│   ├── MedicalCalculatorContainer.tsx
│   ├── GlasgowScaleCalculator.tsx # Échelle de Glasgow
│   ├── InfusionRateCalculator.tsx # Calcul de débit de perfusion
│   └── ...                        # Champs, sélecteurs et affichage des résultats
├── checklist/                     # Organisation et validation des actes de soins
│   ├── CareChecklistContainer.tsx
│   ├── CareList.tsx / CareItemCard.tsx
│   ├── CareStatusBadge.tsx / DateFilterBar.tsx
│   ├── ValidateCareModal.tsx
│   ├── care.ts                    # Types / logique métier
│   ├── route.ts                   # Route API checklist
│   └── validation/route.ts        # Route API validation d'un soin
├── components/                    # Composants globaux de navigation
│   ├── DashboardGrid.tsx
│   └── NavigationTabs.tsx
├── dar/                           # Génération automatisée des fiches DAR
│   ├── DarGeneratorContainer.tsx
│   ├── DarForm.tsx / DarPreview.tsx
│   ├── PatientInfoBar.tsx
│   └── PdfButton.tsx              # Export PDF
├── db/                            # Couche données (DrizzleORM + PostgreSQL)
│   ├── index.ts                   # Connexion à la base
│   └── schema.ts                  # Schéma relationnel
├── protocoles/                    # Bibliothèque de protocoles médicaux
│   ├── ProtocolLibraryContainer.tsx
│   ├── ProtocolCategoryList.tsx / ProtocolList.tsx / ProtocolCard.tsx
│   ├── ProtocolSearchBar.tsx / ProtocolDetailModal.tsx
│   └── protocoles.ts              # Types / logique métier
├── drizzle.config.ts              # Configuration Drizzle Kit
├── layout.tsx / page.tsx
└── globals.css
```
