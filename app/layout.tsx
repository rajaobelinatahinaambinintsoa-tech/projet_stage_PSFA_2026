// app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Polyclinique - Espace Soignant',
  description: 'Application d\'assistance aux tâches de soins et transmissions',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-slate-50 min-h-screen font-sans text-slate-800 antialiased">
        {/* En-tête principal de la polyclinique */}
        <header className="bg-blue-800 text-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold tracking-wide">Polyclinique</span>
              <span className="bg-blue-600 text-xs px-2 py-1 rounded text-blue-100 font-medium">
                Espace Soignant
              </span>
            </div>
            <div className="text-sm font-medium">
              <span>Service Soins</span>
            </div>
          </div>
        </header>

        {/* Zone de contenu dynamique */}
        <main className="max-w-7xl mx-auto p-4 sm:p-6">{children}</main>
      </body>
    </html>
  );
}