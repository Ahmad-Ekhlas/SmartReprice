import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, Loader2 } from 'lucide-react';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { toast } from 'sonner';

/**
 * Login page with Internet Identity authentication and glassmorphism styling
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginStatus, identity } = useInternetIdentity();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await login();
      toast.success('Login successful!');
      navigate({ to: '/' });
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.message === 'User is already authenticated') {
        navigate({ to: '/' });
      } else {
        toast.error('Login failed. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const isAuthenticating = loginStatus === 'logging-in' || isLoading;

  // If already authenticated, redirect to dashboard
  if (identity) {
    navigate({ to: '/' });
    return null;
  }

  return (
    <Card className="backdrop-blur-xl bg-card/95 border-border/50 shadow-2xl">
      <CardHeader className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg">
            <TrendingUp className="h-8 w-8 text-primary-foreground" />
          </div>
        </div>
        <div>
          <CardTitle className="text-3xl font-bold">Welcome to SmartReprice</CardTitle>
          <CardDescription className="text-base mt-2">
            Sign in to access your pricing optimization dashboard
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <Button
            onClick={handleLogin}
            disabled={isAuthenticating}
            className="w-full h-12 text-base bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
          >
            {isAuthenticating ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Authenticating...
              </>
            ) : (
              'Sign In with Internet Identity'
            )}
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-border/50" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">Secure Authentication</span>
          </div>
        </div>

        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            New to SmartReprice? Signing in will automatically create your account.
          </p>
          <p className="text-xs text-muted-foreground">
            By continuing, you agree to our{' '}
            <a href="/legal" className="underline hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
