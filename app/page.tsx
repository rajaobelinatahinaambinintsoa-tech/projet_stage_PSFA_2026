// app/page.tsx
'use client';
import { useState } from 'react';
import NavigationTabs, { TabType } from './components/NavigationTabs';
import DashboardGrid from './components/DashboardGrid';

// Importation des 4 conteneurs de vos fonctionnalités
import { MedicalCalculatorContainer } from './calculator/MedicalCalculatorContainer';
import { DarGeneratorContainer } from './dar/DarGeneratorContainer';
import { CareChecklistContainer } from './checklist/CareChecklistContainer';
import { ProtocolLibraryContainer } from './protocoles/ProtocolLibraryContainer';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType | 'home'>('home');

  return (
    <div>
      {/* Barre d'accueil et sélection */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold text-slate-800">Tableau de bord de soins</h1>
        {activeTab !== 'home' && (
          <button
            onClick={() => setActiveTab('home')}
            className="text-xs bg-slate-200 text-slate-700 px-3 py-1.5 rounded hover:bg-slate-300 transition-colors"
          >
            &larr; Retour à l&apos;accueil
          </button>
        )}
      </div>

      {/* Barre d'onglets de navigation */}
      {activeTab !== 'home' && (
        <NavigationTabs
          activeTab={activeTab as TabType}
          setActiveTab={(tab) => setActiveTab(tab)}
        />
      )}

      {/* Affichage conditionnel selon le choix du soignant */}
      {activeTab === 'home' && (
        <DashboardGrid onSelectTab={(tab) => setActiveTab(tab)} />
      )}

      {activeTab === 'checklist' && <CareChecklistContainer />}
      {activeTab === 'calculator' && <MedicalCalculatorContainer />}
      {activeTab === 'dar' && <DarGeneratorContainer />}
      {activeTab === 'protocoles' && <ProtocolLibraryContainer />}
    </div>
  );
}