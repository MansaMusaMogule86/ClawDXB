
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AIEmployeesPage from './pages/AIEmployeesPage';
import InboxPage from './pages/InboxPage';
import AnalyticsPage from './pages/AnalyticsPage';
import LabPage from './pages/LabPage';
import OnboardingFlow from './pages/OnboardingFlow';
import Sidebar from './components/Sidebar';
import { useAuth } from './hooks/useAuth';

const App: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium">Loading CLAWDUBAI...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding/*" element={<OnboardingFlow />} />
        
        {/* Protected Dashboard Routes */}
        <Route path="/dashboard/*" element={
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-auto bg-slate-50">
              <Routes>
                <Route index element={<Dashboard />} />
                <Route path="employees" element={<AIEmployeesPage />} />
                <Route path="inbox" element={<InboxPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="lab" element={<LabPage />} />
              </Routes>
            </main>
          </div>
        } />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
