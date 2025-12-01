import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

/**
 * Compliance footer component displaying safety disclaimer
 * Reminds users that AI recommendations require human approval
 */
export default function ComplianceFooter() {
  return (
    <Alert className="mt-6 border-primary/30 bg-primary/5 backdrop-blur-sm">
      <AlertCircle className="h-4 w-4 text-primary" />
      <AlertDescription className="text-xs">
        <strong>Important:</strong> All AI-generated pricing recommendations are suggestions only and require human review and approval. 
        You are responsible for all pricing decisions. See our{' '}
        <a href="/legal" className="underline hover:text-foreground transition-colors">
          Legal & Compliance
        </a>{' '}
        page for full details.
      </AlertDescription>
    </Alert>
  );
}
