import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { TracksPage } from './features/tracks/TracksPage';
import { DailyLogPage } from './features/daily-log/DailyLogPage';
import { KnowledgeBankPage } from './features/knowledge/KnowledgeBankPage';
// Placeholder for history
import { Card, CardContent } from './components/ui/Card';

function App() {
  const [currentView, setCurrentView] = useState('Tracks');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case 'Tracks':
        return <TracksPage />;
      case 'DailyLog':
        return <DailyLogPage />;
      case 'Resources':
        return <KnowledgeBankPage />;
      case 'History':
        return (
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">History</h1>
            <Card><CardContent className="p-6 text-muted-foreground">Log history coming soon...</CardContent></Card>
          </div>
        );
      default:
        return <TracksPage />;
    }
  };

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden font-sans">
      {/* Mobile Drawer Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar
          currentView={currentView}
          onViewChange={(view) => {
            setCurrentView(view);
            setIsSidebarOpen(false);
          }}
        />
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative w-full">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center p-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-30">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 -ml-2 rounded-md hover:bg-secondary text-muted-foreground"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <span className="ml-3 font-semibold text-lg">My Learning OS</span>
        </div>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
