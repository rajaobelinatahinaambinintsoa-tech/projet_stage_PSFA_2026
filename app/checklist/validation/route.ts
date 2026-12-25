import { NextResponse } from "next/server";
import { db } from "@/app/db";
import { soins, validationsSoins } from "@/app/db/schema";
import { eq } from "drizzle-orm";

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { idSoin, idSoignant, remarque } = body;

    if (!idSoin || !idSoignant) {
      return NextResponse.json(
        { success: false, error: "idSoin et idSoignant sont obligatoires" },
        { status: 400 },
      );
    }

    // Execution dans une transaction pour mettre à jour le soin et enregistrer la validation
    const resultat = await db.transaction(async (tx) => {
      // 1. Mise à jour du statut du soin en 'EFFECTUE'
      const [soinMisAJour] = await tx
        .update(soins)
        .set({ statut: "EFFECTUE" })
        .where(eq(soins.idSoin, Number(idSoin)))
        .returning();

      if (!soinMisAJour) {
        throw new Error("Soin non trouvé");
      }

      // 2. Création de l'enregistrement de validation (traçabilité)
      await tx
        .insert(validationsSoins)
        .values({
          idSoin: Number(idSoin),
          idSoignant: Number(idSoignant),
          remarque: remarque || null,
        })
        .onConflictDoUpdate({
          target: validationsSoins.idSoin, // Cibler la contrainte d'unicité sur idSoin
          set: {
            idSoignant: Number(idSoignant),
            remarque: remarque || null,
            valideLe: new Date(), // Re-horodater la validation
          },
        });

      return soinMisAJour;
    });

    return NextResponse.json(
      { success: true, message: "Soin validé avec succès", data: resultat },
      { status: 200 },
    );
  } catch (error) {
    console.error("Erreur lors de la validation du soin:", error);
    return NextResponse.json(
      { success: false, error: "Impossible de valider le soin" },
      { status: 500 },
    );
  }
}
