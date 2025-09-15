import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LandingPage } from './components/LandingPage';
import { LoginForm } from './components/LoginForm';
import { SignupForm } from './components/SignupForm';
import { EmailVerification } from './components/EmailVerification';
import { CrmDashboard } from './components/CrmDashboard';
import { SuperAdminDashboard } from './components/SuperAdminDashboard';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ApiStatus } from './components/ApiStatus';
import { Toaster } from './components/ui/sonner';

type Page = 'landing' | 'login' | 'signup' | 'email-verification';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [pendingVerification, setPendingVerification] = useState<{
    email: string;
    userName: string;
  } | null>(null);
  const { user, isLoading, isAdmin, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading application...</p>
          <p className="text-sm text-gray-500 mt-2">Please wait while we initialize your session</p>
        </div>
      </div>
    );
  }

  // If user is authenticated, show appropriate dashboard
  if (isAuthenticated && user) {
    return (
      <div>
        <ApiStatus />
        {isAdmin() ? <SuperAdminDashboard /> : <CrmDashboard />}
      </div>
    );
  }

  // Handle successful signup (when email verification is needed)
  const handleSignupSuccess = (email: string, userName: string) => {
    setPendingVerification({ email, userName });
    setCurrentPage('email-verification');
  };

  // Handle successful email verification
  const handleEmailVerified = () => {
    setPendingVerification(null);
    setCurrentPage('landing');
  };

  // Show authentication pages
  const renderAuthPage = () => {
    switch (currentPage) {
      case 'login':
        return (
          <LoginForm 
            onBack={() => setCurrentPage('landing')}
            onSwitchToSignup={() => setCurrentPage('signup')}
          />
        );
      case 'signup':
        return (
          <SignupForm 
            onBack={() => setCurrentPage('landing')}
            onSwitchToLogin={() => setCurrentPage('login')}
            onSignupSuccess={handleSignupSuccess}
          />
        );
      case 'email-verification':
        return pendingVerification ? (
          <EmailVerification
            email={pendingVerification.email}
            userName={pendingVerification.userName}
            onBack={() => setCurrentPage('signup')}
            onVerified={handleEmailVerified}
          />
        ) : (
          <LandingPage 
            onLoginClick={() => setCurrentPage('login')}
            onSignupClick={() => setCurrentPage('signup')}
          />
        );
      default:
        return (
          <LandingPage 
            onLoginClick={() => setCurrentPage('login')}
            onSignupClick={() => setCurrentPage('signup')}
          />
        );
    }
  };

  return (
    <div>
      {currentPage === 'landing' && <ApiStatus />}
      {renderAuthPage()}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
        <Toaster 
          position="top-right"
          expand={true}
          richColors={true}
          closeButton={true}
        />
      </AuthProvider>
    </ErrorBoundary>
  );
}