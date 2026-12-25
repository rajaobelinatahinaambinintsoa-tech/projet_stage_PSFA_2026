import { NextResponse } from 'next/server';
import { db } from '../../../db';
import { protocoles } from '../../../db/schema';
import { eq } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const idProtocole = parseInt(id, 10);

    if (isNaN(idProtocole)) {
      return NextResponse.json({ success: false, error: 'Identifiant de protocole invalide.' }, { status: 400 });
    }

    // Recherche du protocole par son ID
    const protocole = await db.query.protocoles.findFirst({
      where: eq(protocoles.idProtocole, idProtocole),
      with: {
        categorie: {
          columns: {
            idCategorie: true,
            nomCategorie: true,
          },
        },
      },
    });

    if (!protocole) {
      return NextResponse.json({ success: false, error: 'Protocole non trouvé.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: protocole }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la consultation du protocole:', error);
    return NextResponse.json(
      { success: false, error: 'Impossible de charger le protocole sélectionné.' },
      { status: 500 }
    );
  }
}