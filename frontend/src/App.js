import React, { useState } from 'react';
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Pages
import LoginPage from './components/pages/LoginPage';
import WelcomePage from './components/pages/WelcomePage';
import ContentPage from './components/pages/ContentPage';
import FilesPage from './components/pages/FilesPage';
import UsersPage from './components/pages/UsersPage';
import SettingsPage from './components/pages/SettingsPage';
import InsightsPage from './components/pages/InsightsPage';

// Layout
import MainLayout from './components/layout/MainLayout';
import { collections } from './data/mock';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  // Protected Route wrapper
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/admin/login" replace />;
    }
    return children;
  };

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          {/* Login Route */}
          <Route
            path="/admin/login"
            element={
              isAuthenticated ? (
                <Navigate to="/content/welcome" replace />
              ) : (
                <LoginPage onLogin={handleLogin} />
              )
            }
          />
          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />

          {/* Protected Routes */}
          <Route
            path="/content/welcome"
            element={
              <ProtectedRoute>
                <MainLayout
                  secondarySidebarItems={[{ id: 'welcome', name: 'Welcome to Directus!', icon: 'Rabbit', active: true }]}
                  headerProps={{
                    title: 'Welcome to Directus!',
                    subtitle: 'Get Started',
                    breadcrumb: true,
                    icon: 'Hand',
                    iconColor: '#F59E0B'
                  }}
                >
                  <WelcomePage />
                </MainLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/content/:collectionId?"
            element={
              <ProtectedRoute>
                <ContentPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/content"
            element={
              <ProtectedRoute>
                <ContentPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/files/*"
            element={
              <ProtectedRoute>
                <FilesPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/users/*"
            element={
              <ProtectedRoute>
                <UsersPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/insights/*"
            element={
              <ProtectedRoute>
                <InsightsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings/*"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/explore/*"
            element={
              <ProtectedRoute>
                <ContentPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/extensions/*"
            element={
              <ProtectedRoute>
                <SettingsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documentation/*"
            element={
              <ProtectedRoute>
                <MainLayout
                  secondarySidebarItems={[]}
                  headerProps={{
                    title: 'Documentation',
                    subtitle: '',
                    breadcrumb: true,
                    icon: 'FileText',
                    iconColor: '#6644FF'
                  }}
                >
                  <div className="text-center py-16">
                    <p className="text-gray-500">Documentation coming soon...</p>
                  </div>
                </MainLayout>
              </ProtectedRoute>
            }
          />

          {/* Redirect root to login or welcome */}
          <Route
            path="/"
            element={
              <Navigate to={isAuthenticated ? "/content/welcome" : "/admin/login"} replace />
            }
          />

          {/* Catch all - redirect to appropriate page */}
          <Route
            path="*"
            element={
              <Navigate to={isAuthenticated ? "/content/welcome" : "/admin/login"} replace />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
