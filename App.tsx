
import React, { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { WasteScanner } from './components/WasteScanner';
import { ScheduleCollection } from './components/ScheduleCollection';
import { Marketplace } from './components/Marketplace';
import { Rewards } from './components/Rewards';
import { Profile } from './components/Profile';
import { Navigation } from './components/Navigation';
import { Auth } from './components/Auth';
import { Onboarding } from './components/Onboarding';
import { AppScreen } from './types';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>(AppScreen.DASHBOARD);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false); 

  const handleLogin = (user: any) => {
    setIsAuthenticated(true);
    // CRITICAL: Force navigation to Dashboard (Home) after login.
    setCurrentScreen(AppScreen.DASHBOARD); 
    // DISABLED Onboarding to ensure "nothing else" blocks the view.
    setShowOnboarding(false); 
  };

  if (!isAuthenticated) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case AppScreen.DASHBOARD:
        return <Dashboard onNavigate={setCurrentScreen} />;
      case AppScreen.SCANNER:
        return <WasteScanner />;
      case AppScreen.SCHEDULE:
        return <ScheduleCollection />;
      case AppScreen.MARKETPLACE:
        return <Marketplace />;
      case AppScreen.REWARDS:
        return <Rewards />;
      case AppScreen.PROFILE:
        return <Profile onBack={() => setCurrentScreen(AppScreen.DASHBOARD)} />;
      default:
        return <Dashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="h-full w-full bg-gray-50 flex justify-center font-sans text-gray-900">
      {/* Mobile container simulation for desktop view */}
      <div className="w-full max-w-md bg-white h-full relative shadow-2xl overflow-hidden flex flex-col">
        
        {showOnboarding && <Onboarding onComplete={() => setShowOnboarding(false)} />}

        <main className="flex-1 overflow-y-auto no-scrollbar relative">
          {renderScreen()}
        </main>
        {/* Hide bottom nav on Profile screen for a full-page feel */}
        {currentScreen !== AppScreen.PROFILE && (
          <Navigation currentScreen={currentScreen} onNavigate={setCurrentScreen} />
        )}
      </div>
    </div>
  );
}
