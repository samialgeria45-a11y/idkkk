import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Auth } from './pages/Auth';
import { LandingPage } from './pages/LandingPage';
import { CreatorLandingPage } from './pages/CreatorLandingPage';
import { BrandLandingPage } from './pages/BrandLandingPage';
import { CreatorDashboard } from './pages/CreatorDashboard';
import { BrandDashboard } from './pages/BrandDashboard';
import { CreateCampaign } from './pages/CreateCampaign';
import { ManageCampaigns } from './pages/ManageCampaigns';
import { Marketplace } from './pages/Marketplace';
import { CampaignDetails } from './pages/CampaignDetails';
import { Wallet } from './pages/Wallet';
import { Profile } from './pages/Profile';
import { UserRole } from './types';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';

const AppContent: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>('CREATOR');
  const [initialAuthRole, setInitialAuthRole] = useState<UserRole | undefined>(undefined);
  const { dir } = useLanguage();
  const navigate = useNavigate();

  // Update HTML direction for RTL support
  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = dir === 'rtl' ? 'ar' : 'en';
  }, [dir]);

  const handleGetStarted = (role?: UserRole) => {
    setInitialAuthRole(role);
    // When "Get Started" is clicked from a sub-landing page or main landing page with a specific role,
    // we take them to the Auth flow.
    navigate('/auth');
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsAuthenticated(true);
    navigate('/');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setInitialAuthRole(undefined);
    navigate('/');
  };

  // Helper component to wrap Landing Pages and handle navigation logic
  const LandingWrapper = ({ children }: { children: React.ReactNode }) => {
      // If we are authenticated, redirect to dashboard
      if (isAuthenticated) return <Navigate to="/" />;
      return <>{children}</>;
  };

  return (
    <Routes>
       {/* Public Routes */}
       <Route path="/creators" element={
         <LandingWrapper>
            <CreatorLandingPage onGetStarted={handleGetStarted} />
         </LandingWrapper>
       } />
       <Route path="/brands" element={
          <LandingWrapper>
             <BrandLandingPage onGetStarted={handleGetStarted} />
          </LandingWrapper>
       } />
       <Route path="/auth" element={
          <LandingWrapper>
             <Auth onLogin={handleLogin} onBack={() => navigate('/')} initialRole={initialAuthRole} />
          </LandingWrapper>
       } />

       {/* Main Landing Page */}
       <Route path="/landing" element={
          <LandingWrapper>
             <LandingPage onGetStarted={handleGetStarted} />
          </LandingWrapper>
       } />

      {/* Dashboard Routes (Protected) */}
      <Route path="/*" element={
        isAuthenticated ? (
          <Layout userRole={userRole} onLogout={handleLogout}>
            <Routes>
              {userRole === 'CREATOR' ? (
                <>
                  <Route path="/" element={<CreatorDashboard />} />
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="/create-campaign" element={<CreateCampaign />} />
                  <Route path="/my-campaigns" element={<ManageCampaigns />} />
                  <Route path="/campaign/:id" element={<CampaignDetails />} />
                  <Route path="/wallet" element={<Wallet />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </>
              ) : (
                <>
                  <Route path="/" element={<BrandDashboard />} />
                  <Route path="/create-campaign" element={<CreateCampaign />} />
                  <Route path="/wallet" element={<Wallet />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="*" element={<Navigate to="/" />} />
                </>
              )}
            </Routes>
          </Layout>
        ) : (
           <Navigate to="/landing" />
        )
      } />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </LanguageProvider>
  );
};

export default App;