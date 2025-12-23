import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import routes from './routes';

import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { FuturisticBackground } from '@/components/effects/FuturisticBackground';
import { AuthProvider } from '@/contexts/AuthContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { RouteGuard } from '@/components/common/RouteGuard';
import { Toaster } from '@/components/ui/toaster';

const App: React.FC = () => {
  return (
    <Router>
      <LanguageProvider>
        <ThemeProvider>
          <AuthProvider>
            <RouteGuard>
              <FuturisticBackground />
              <div className="flex flex-col min-h-screen relative">
                <Header />
                <main className="flex-grow">
                  <Routes>
                    {routes.map((route, index) => (
                      <Route
                        key={index}
                        path={route.path}
                        element={route.element}
                      />
                    ))}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </main>
                <Footer />
              </div>
              <Toaster />
            </RouteGuard>
          </AuthProvider>
        </ThemeProvider>
      </LanguageProvider>
    </Router>
  );
};

export default App;
