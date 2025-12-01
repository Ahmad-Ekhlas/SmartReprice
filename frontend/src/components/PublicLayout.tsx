import { Link } from '@tanstack/react-router';
import { TrendingUp, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

/**
 * Layout wrapper component for public pages with full-width header, footer, and main content area that accepts children prop.
 */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen w-full flex flex-col">
      {/* Public header - full width */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold">SmartReprice</h1>
          </div>
          <Link to="/login">
            <Button className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300">
              Sign Up / Login
            </Button>
          </Link>
        </div>
      </header>
      
      {/* Main content - full width */}
      <main className="flex-1 w-full">
        {children}
      </main>
      
      {/* Public footer - full width */}
      <footer className="w-full border-t py-6 px-4 text-center text-sm text-muted-foreground bg-background/50 backdrop-blur-sm">
        <p>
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
      </footer>
    </div>
  );
}
