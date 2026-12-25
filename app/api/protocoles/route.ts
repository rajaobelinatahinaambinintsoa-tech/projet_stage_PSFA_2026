import { NextResponse } from "next/server";
import { db } from "../../db";
import { protocoles } from "../../db/schema";
import { ilike, eq, or, and, desc } from "drizzle-orm";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const categorieId = searchParams.get("categorie");

    // Construction dynamique des conditions de filtrage
    const conditions = [];

    if (search) {
      const query = `%${search}%`;
      conditions.push(
        or(
          ilike(protocoles.titre, query),
          ilike(protocoles.motsCles, query),
          ilike(protocoles.descriptionCourte, query),
        ),
      );
    }

    if (categorieId) {
      conditions.push(eq(protocoles.idCategorie, parseInt(categorieId, 10)));
    }

    // Exécution de la requête avec jointure sur la catégorie
    const listeProtocoles = await db.query.protocoles.findMany({
      where: conditions.length > 0 ? and(...conditions) : undefined,
      orderBy: [desc(protocoles.misAJourLe)],
      with: {
        categorie: {
          columns: {
            idCategorie: true,
            nomCategorie: true,
          },
        },
      },
    });

    return NextResponse.json(
      { success: true, data: listeProtocoles },
      { status: 200 },
    );
  } catch (error) {
    console.error("Erreur lors de la recherche des protocoles:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur lors de la récupération des protocoles.",
      },
      { status: 500 },
    );
  }
}
