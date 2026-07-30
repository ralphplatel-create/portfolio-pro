import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';

// Providers personnalisés
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { NotificationProvider } from './context/NotificationContext';
import { OnlineStatusProvider } from './context/OnlineStatusContext';

// Layout principal (chargé immédiatement)
import MainLayout from './layouts/MainLayout';

// Composants de fallback et d'erreur
import LoadingFallback from './components/LoadingFallback';
import RouteErrorBoundary from './components/RouteErrorBoundary';

// Lazy loading des pages (code splitting automatique)
const Home = lazy(() => import('./pages/Home'));
const Team = lazy(() => import('./pages/Team'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const AdminMessages = lazy(() => import('./pages/AdminMessages'));

// Composant pour animer les transitions de routes
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<LoadingFallback />}>
                <Home />
              </Suspense>
            }
          />
          <Route
            path="equipe"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <Team />
              </Suspense>
            }
          />
          <Route
            path="projets"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <Projects />
              </Suspense>
            }
          />
          <Route
            path="projets/:id"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <ProjectDetails />
              </Suspense>
            }
          />
          <Route
            path="contact"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <Contact />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <NotFound />
              </Suspense>
            }
          />
          <Route
            path="admin/messages"
            element={
              <Suspense fallback={<LoadingFallback />}>
                <AdminMessages />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <ThemeProvider>
          <NotificationProvider>
            <OnlineStatusProvider>
              <BrowserRouter>
                <RouteErrorBoundary>
                  <AnimatedRoutes />
                </RouteErrorBoundary>
              </BrowserRouter>
            </OnlineStatusProvider>
          </NotificationProvider>
        </ThemeProvider>
      </LanguageProvider>
    </HelmetProvider>
  );
}