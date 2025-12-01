import { Shield, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

/**
 * Compliance badge component displaying adherence to fair pricing practices
 * Shows trust signal to users that the application follows ethical guidelines
 */
export default function ComplianceBadge() {
  return (
    <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 backdrop-blur-sm">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold">Fair Pricing Certified</h3>
              <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <p className="text-xs text-muted-foreground">
              Following best practices for ethical pricing recommendations
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
