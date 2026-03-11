import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import CertificationFlowPage from './pages/CertificationFlowPage';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ListeningRoomPage from './pages/ListeningRoomPage';
import TrainingCenterPage from './pages/TrainingCenterPage';
import ModeratorPanelPage from './pages/ModeratorPanelPage';
import UserProfilePage from './pages/UserProfilePage';
import DashboardRedirect from './pages/DashboardRedirect';
import ListenerDashboard from './pages/ListenerDashboard';
import SpeakerDashboard from './pages/SpeakerDashboard';
import type { RootState } from './store';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useSelector((s: RootState) => s.auth.isAuthenticated);
  const user = useSelector((s: RootState) => s.auth.user);
  
  React.useEffect(() => {
    console.log(`[Auth] ProtectedRoute check - Authenticated: ${isAuthenticated}, User: ${user?.email || 'None'}`);
  }, [isAuthenticated, user]);

  if (!isAuthenticated) {
    console.log("[Auth] Not authenticated, redirecting to login");
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected — wrapped in AppLayout */}
        {/* Dashboards and Redirects */}
        <Route path="/dashboard" element={<ProtectedRoute><DashboardRedirect /></ProtectedRoute>} />
        <Route path="/listener/home" element={<ProtectedRoute><AppLayout><ListenerDashboard /></AppLayout></ProtectedRoute>} />
        <Route path="/speaker/home" element={<ProtectedRoute><AppLayout><SpeakerDashboard /></AppLayout></ProtectedRoute>} />

        {/* Existing Routes */}
        <Route path="/room/:id" element={<ProtectedRoute><AppLayout><ListeningRoomPage /></AppLayout></ProtectedRoute>} />
        <Route path="/room" element={<ProtectedRoute><AppLayout><ListeningRoomPage /></AppLayout></ProtectedRoute>} />
        <Route path="/training" element={<ProtectedRoute><AppLayout><TrainingCenterPage /></AppLayout></ProtectedRoute>} />
        <Route path="/moderator" element={<ProtectedRoute><AppLayout><ModeratorPanelPage /></AppLayout></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><AppLayout><UserProfilePage /></AppLayout></ProtectedRoute>} />

        {/* Certification flow — full-screen (still protected, uses AppLayout for nav) */}
        <Route path="/certify" element={
          <ProtectedRoute>
            <AppLayout>
              <CertificationFlowPage />
            </AppLayout>
          </ProtectedRoute>
        } />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
