import { NextResponse } from "next/server";
import { db } from "@/app/db";
import { soins } from "@/app/db/schema";
import { gte, lte, and, asc } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const dateParam =
      searchParams.get("date") || new Date().toISOString().split("T")[0];

    // Définition des bornes de la journée (00:00:00 à 23:59:59)
    const debutJour = new Date(`${dateParam}T00:00:00.000Z`);
    const finJour = new Date(`${dateParam}T23:59:59.999Z`);

    const listeSoins = await db.query.soins.findMany({
      where: and(
        gte(soins.heurePrevue, debutJour),
        lte(soins.heurePrevue, finJour),
      ),
      orderBy: [asc(soins.heurePrevue)],
      with: {
        patient: true,
        validation: {
          with: {
            soignant: true,
          },
        },
      },
    });

    return NextResponse.json(
      { success: true, data: listeSoins },
      { status: 200 },
    );
  } catch (error) {
    console.error("Erreur lors de la récupération des soins:", error);
    return NextResponse.json(
      { success: false, error: "Erreur lors de la récupération des soins" },
      { status: 500 },
    );
  }
}
