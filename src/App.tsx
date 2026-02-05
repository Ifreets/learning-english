import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import DashboardPage from './features/dashboard/DashboardPage';
import RoadmapPage from './features/roadmap/RoadmapPage';
import VocabularyPage from './features/vocabulary/VocabularyPage';
import PracticePage from './features/practice/PracticePage';
import HistoryPage from './features/history/HistoryPage';
import { ViewType } from './types';
import { Menu } from 'lucide-react';
import { cn } from './lib/utils';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>('Dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case 'Dashboard':
        return <DashboardPage />;
      case 'Planner': // Mapping "One of the Roadmap" to Planner
        return <RoadmapPage />;
      case 'Vocabulary':
        return <VocabularyPage />;
      case 'Timer': // Mapping Practice to Timer
        return <PracticePage />;
      case 'History':
        return <HistoryPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-50 transition-colors duration-300">
      {/* Sidebar (Desktop) */}
      <Sidebar currentView={currentView} setView={setCurrentView} />

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 z-40 flex justify-between items-center shadow-sm">
        <h1 className="font-bold text-lg">Roadmapper</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={cn(
        "fixed inset-0 bg-black/50 z-50 md:hidden transition-opacity",
        isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )} onClick={() => setIsMobileMenuOpen(false)}>
        <div className={cn(
          "bg-white dark:bg-slate-900 w-3/4 h-full shadow-2xl transition-transform duration-300 transform p-4",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )} onClick={e => e.stopPropagation()}>
          <Sidebar currentView={currentView} setView={(v) => { setCurrentView(v); setIsMobileMenuOpen(false); }} className="static w-full h-auto border-none shadow-none bg-transparent" />
        </div>
      </div>

      <main className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8 max-w-7xl mx-auto w-full">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
