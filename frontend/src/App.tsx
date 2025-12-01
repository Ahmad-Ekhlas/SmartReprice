import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import { SidebarProvider } from '@/components/ui/sidebar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppLayout from './components/AppLayout';
import AuthLayout from './components/AuthLayout';
import PublicLayout from './components/PublicLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProductsPage from './pages/ProductsPage';
import ProductFormPage from './pages/ProductFormPage';
import ImportProductPage from './pages/ImportProductPage';
import OptimizerPage from './pages/OptimizerPage';
import AnalyticsPage from './pages/AnalyticsPage';
import DataExportPage from './pages/DataExportPage';
import LegalCompliancePage from './pages/LegalCompliancePage';
import SettingsPage from './pages/SettingsPage';
import AdminConsolePage from './pages/AdminConsolePage';

const queryClient = new QueryClient();

// Root route
const rootRoute = createRootRoute();

// Public landing page route
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/landing',
  component: () => (
    <PublicLayout>
      <LandingPage />
    </PublicLayout>
  ),
});

// Login/signup route
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: () => (
    <AuthLayout>
      <LoginPage />
    </AuthLayout>
  ),
});

// Authenticated routes with AppLayout
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => (
    <AppLayout>
      <DashboardPage />
    </AppLayout>
  ),
});

const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products',
  component: () => (
    <AppLayout>
      <ProductsPage />
    </AppLayout>
  ),
});

const newProductRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/new',
  component: () => (
    <AppLayout>
      <ProductFormPage />
    </AppLayout>
  ),
});

const editProductRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/products/edit/$sku',
  component: () => (
    <AppLayout>
      <ProductFormPage />
    </AppLayout>
  ),
});

const importProductRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/import',
  component: () => (
    <AppLayout>
      <ImportProductPage />
    </AppLayout>
  ),
});

const optimizerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/optimizer',
  component: () => (
    <AppLayout>
      <OptimizerPage />
    </AppLayout>
  ),
});

const analyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/analytics',
  component: () => (
    <AppLayout>
      <AnalyticsPage />
    </AppLayout>
  ),
});

const dataExportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/export',
  component: () => (
    <AppLayout>
      <DataExportPage />
    </AppLayout>
  ),
});

const legalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/legal',
  component: () => (
    <AppLayout>
      <LegalCompliancePage />
    </AppLayout>
  ),
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: () => (
    <AppLayout>
      <SettingsPage />
    </AppLayout>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: () => (
    <AppLayout>
      <AdminConsolePage />
    </AppLayout>
  ),
});

// Build the route tree with all routes
const routeTree = rootRoute.addChildren([
  landingRoute,
  loginRoute,
  dashboardRoute,
  productsRoute,
  newProductRoute,
  editProductRoute,
  importProductRoute,
  optimizerRoute,
  analyticsRoute,
  dataExportRoute,
  legalRoute,
  settingsRoute,
  adminRoute,
]);

// Create the router instance
const router = createRouter({ routeTree });

// TypeScript module augmentation for type-safe routing
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

/**
 * Main application component with authentication, routing, theme, and query client providers including all new feature routes
 */
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <SidebarProvider>
          <RouterProvider router={router} />
          <Toaster />
        </SidebarProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
