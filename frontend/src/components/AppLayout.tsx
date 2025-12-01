import { useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import AppSidebar from './AppSidebar';
import ProfileSetupModal from './ProfileSetupModal';
import { SidebarInset, SidebarTrigger, useSidebar } from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { TrendingUp, Heart, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '@/hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';

/**
 * Root layout component with authentication check, sidebar navigation, profile setup, and click-outside-to-close functionality
 */
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const { identity, clear, isInitializing } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const { setOpenMobile, isMobile, openMobile } = useSidebar();

  const isAuthenticated = !!identity;

  // Redirect to landing if not authenticated
  useEffect(() => {
    if (!isInitializing && !isAuthenticated) {
      navigate({ to: '/landing' });
    }
  }, [isAuthenticated, isInitializing, navigate]);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    if (!isMobile || !openMobile) return;

    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.querySelector('[data-sidebar="sidebar"]');
      const trigger = document.querySelector('[data-sidebar="trigger"]');
      
      if (
        sidebar &&
        !sidebar.contains(event.target as Node) &&
        trigger &&
        !trigger.contains(event.target as Node)
      ) {
        setOpenMobile(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobile, openMobile, setOpenMobile]);

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    navigate({ to: '/landing' });
  };

  // Show loading state while checking authentication
  if (isInitializing || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <>
      {/* Profile setup modal for first-time users */}
      {showProfileSetup && <ProfileSetupModal />}
      
      {/* Glassmorphism sidebar with navigation */}
      <AppSidebar />
      <SidebarInset>
        {/* Sticky header with glassmorphism effect - never overlapped by sidebar */}
        <header className="sticky top-0 z-50 flex h-16 shrink-0 items-center gap-2 border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60 px-4 transition-all duration-300">
          <SidebarTrigger className="-ml-1" data-sidebar="trigger" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex items-center gap-2 flex-1">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold">SmartReprice</h1>
          </div>
          <div className="flex items-center gap-2">
            {userProfile && (
              <span className="text-sm text-muted-foreground hidden sm:inline">
                Welcome, {userProfile.name}
              </span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>
        
        {/* Main content area with smooth fade-in animation */}
        <main className="flex-1 p-4 sm:p-8 animate-in fade-in duration-500">
          {children}
        </main>
        
        {/* Footer with attribution and compliance notice */}
        <footer className="border-t py-6 px-4 sm:px-8 text-center text-sm text-muted-foreground bg-background/50 backdrop-blur-sm">
          <p className="mb-2">
            © 2025. Built with <Heart className="inline h-3 w-3 text-red-500 fill-red-500" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground hover:underline transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground/80">
            All pricing recommendations are suggestions only and require human approval. See{' '}
            <a href="/legal" className="underline hover:text-foreground transition-colors">
              Legal & Compliance
            </a>{' '}
            for details.
          </p>
        </footer>
      </SidebarInset>
    </>
  );
}
