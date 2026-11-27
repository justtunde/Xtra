import React, { Suspense, lazy } from 'react';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { BrandedLoader } from './components/BrandedLoader';
import { PublicLayout } from './layouts/PublicLayout';

const HomePage = lazy(() => import('./pages/HomePage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ArtworkDetailPage = lazy(() => import('./pages/ArtworkDetailPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminLoginPage = lazy(() => import('./pages/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/AdminDashboardPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const withSuspense = (node: React.ReactNode) => (
  <Suspense fallback={<BrandedLoader />}>{node}</Suspense>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'work', element: withSuspense(<WorkPage />) },
      { path: 'work/:slug', element: withSuspense(<ArtworkDetailPage />) },
      { path: 'about', element: withSuspense(<AboutPage />) },
      { path: 'services', element: withSuspense(<ServicesPage />) },
      { path: 'contact', element: withSuspense(<ContactPage />) },
      { path: 'admin/login', element: withSuspense(<AdminLoginPage />) },
      { path: 'admin', element: withSuspense(<AdminDashboardPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  );
};

export default App;
