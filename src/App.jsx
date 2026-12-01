import React from 'react';
import { FleetProvider, useFleet } from './context/FleetContext';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/common/ToastContainer';
import { DashboardOverview } from './components/dashboard/DashboardOverview';
import { CardsManagement } from './components/cards/CardsManagement';
import { VehiclesDirectory } from './components/vehicles/VehiclesDirectory';
import { DriverExpenses } from './components/expenses/DriverExpenses';
import { FastagManager } from './components/fastag/FastagManager';
import { TransactionLedger } from './components/transactions/TransactionLedger';
import { PolicyRules } from './components/policies/PolicyRules';
import { IssueCardModal } from './components/cards/IssueCardModal';
import { LoadFundsModal } from './components/cards/LoadFundsModal';
import { LoadingScreen } from './components/common/LoadingScreen';
import LoginPage from './components/auth/LoginPage';

const AppContent = () => {
  const { activeTab, isTelemetryBooting, setIsTelemetryBooting } = useFleet();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':  return <DashboardOverview />;
      case 'cards':      return <CardsManagement />;
      case 'vehicles':   return <VehiclesDirectory />;
      case 'expenses':   return <DriverExpenses />;
      case 'fastag':     return <FastagManager />;
      case 'transactions': return <TransactionLedger />;
      case 'policies':   return <PolicyRules />;
      default:           return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-red-500 selection:text-white relative">
      {/* High-Tech Telemetry Boot Loading Screen */}
      {isTelemetryBooting && (
        <LoadingScreen onComplete={() => setIsTelemetryBooting(false)} />
      )}

      <Navbar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto">
            <div key={activeTab} className="animate-tab-enter">
              {renderContent()}
            </div>
          </div>
        </main>
      </div>
      <IssueCardModal />
      <LoadFundsModal />
      <ToastContainer />
    </div>
  );
};

export function App() {
  const { user, loading } = useAuth();

  // Loading splash
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-red-600 via-rose-600 to-red-700 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-red-500/30">
            <span className="text-white text-2xl font-black">Z</span>
          </div>
          <div className="w-6 h-6 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto"/>
        </div>
      </div>
    );
  }

  // Show login if not authenticated
  if (!user) {
    return <LoginPage />;
  }

  // Show dashboard
  return (
    <FleetProvider>
      <AppContent />
    </FleetProvider>
  );
}

export default App;
