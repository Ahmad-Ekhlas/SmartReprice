import { useState } from 'react';
import { useGetAllProducts, useActor } from '@/hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, TrendingUp, TrendingDown, Sparkles, Info, ShieldCheck, Eye, CheckCircle, Loader2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import ComplianceFooter from '@/components/ComplianceFooter';
import { toast } from 'sonner';

/**
 * Pricing optimizer page with AI-powered recommendations, transparency signals, and fully actionable Review/Approve buttons
 */
export default function OptimizerPage() {
  const { data: products, isLoading, error } = useGetAllProducts();
  const { actor } = useActor();
  const [actionLoading, setActionLoading] = useState<{ sku: string; action: 'review' | 'approve' } | null>(null);

  const handleReview = async (sku: string) => {
    if (!actor) return;
    
    setActionLoading({ sku, action: 'review' });
    try {
      await actor.reviewProduct(sku);
      toast.success('Product reviewed successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to review product');
    } finally {
      setActionLoading(null);
    }
  };

  const handleApprove = async (sku: string) => {
    if (!actor) return;
    
    setActionLoading({ sku, action: 'approve' });
    try {
      await actor.approveProduct(sku);
      toast.success('Product approved successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to approve product');
    } finally {
      setActionLoading(null);
    }
  };

  // Loading state with skeleton placeholders
  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Pricing Optimizer</h2>
          <p className="text-muted-foreground mt-1">AI-powered pricing recommendations</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-24 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Error state with user-friendly message
  if (error) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Pricing Optimizer</h2>
          <p className="text-muted-foreground mt-1">AI-powered pricing recommendations</p>
        </div>
        <Alert variant="destructive" className="backdrop-blur-sm">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Failed to load optimization data. Please try again.</AlertDescription>
        </Alert>
      </div>
    );
  }

  // Parse competitor prices from competitor_data (format: "Competitor price: $XX.XX")
  const getCompetitorPrice = (competitorData?: string): number => {
    if (!competitorData) return 0;
    const match = competitorData.match(/\$?(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
  };

  // Calculate optimization metrics for each product
  const productsWithOpportunities = products
    ?.map((product) => {
      const priceDiff = product.recommended_price - product.price;
      const percentChange = (priceDiff / product.price) * 100;
      const potentialRevenue = priceDiff * Number(product.stock_quantity);
      const competitorPrice = getCompetitorPrice(product.competitor_data);
      const competitorDiff = competitorPrice > 0 ? product.price - competitorPrice : 0;
      const competitorPercent = competitorPrice > 0 ? (competitorDiff / competitorPrice) * 100 : 0;

      return {
        ...product,
        competitorPrice,
        priceDiff,
        percentChange,
        potentialRevenue,
        competitorDiff,
        competitorPercent,
        priority: Math.abs(potentialRevenue),
      };
    })
    .sort((a, b) => b.priority - a.priority);

  // Calculate total potential revenue from all recommendations
  const totalPotentialRevenue = productsWithOpportunities?.reduce(
    (sum, p) => sum + (p.potentialRevenue > 0 ? p.potentialRevenue : 0),
    0
  ) || 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Pricing Optimizer</h2>
        <p className="text-muted-foreground mt-1">AI-powered pricing recommendations</p>
      </div>

      {/* Transparency alert explaining AI advisory nature */}
      <Alert className="border-primary/30 bg-primary/5 backdrop-blur-sm">
        <ShieldCheck className="h-4 w-4 text-primary" />
        <AlertDescription className="text-sm">
          <strong>Advisory Only:</strong> All recommendations below are AI-generated suggestions based on competitor pricing and market data. 
          These are <strong>not automatic</strong> and require your review and explicit approval before any price changes are applied. 
          You maintain full control and responsibility for all pricing decisions.
        </AlertDescription>
      </Alert>

      {/* Optimization summary card with glassmorphism */}
      <Card className="border-primary/50 bg-gradient-to-br from-primary/10 to-primary/5 backdrop-blur-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            Optimization Summary
          </CardTitle>
          <CardDescription>Potential revenue increase from AI-suggested pricing</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold text-primary">
            +${totalPotentialRevenue.toFixed(2)}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Across {productsWithOpportunities?.filter((p) => p.potentialRevenue > 0).length || 0} products with positive impact
          </p>
          <div className="mt-4 p-3 rounded-lg bg-background/50 backdrop-blur-sm">
            <div className="flex items-start gap-2">
              <Info className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <p className="text-xs text-muted-foreground">
                These projections are estimates based on current inventory levels and do not account for demand elasticity, 
                market conditions, or competitive responses. Actual results may vary.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product optimization cards grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {productsWithOpportunities?.map((product) => {
          const isIncrease = product.priceDiff > 0;
          const isSignificant = Math.abs(product.percentChange) > 2;
          const isActionLoading = actionLoading?.sku === product.sku;

          return (
            <Card 
              key={product.sku} 
              className={`backdrop-blur-sm bg-card/50 border-border/50 transition-all duration-300 hover:shadow-lg hover:scale-105 ${
                isSignificant ? 'border-primary/30' : ''
              }`}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-base">{product.title}</CardTitle>
                    <CardDescription className="text-xs">{product.category}</CardDescription>
                  </div>
                  {isSignificant && (
                    <Badge variant="outline" className="ml-2 bg-primary/10">
                      High Priority
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Pricing comparison section */}
                <div className="space-y-2 p-3 rounded-lg bg-background/50 backdrop-blur-sm">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Current Price</span>
                    <span className="font-medium">${product.price.toFixed(2)}</span>
                  </div>
                  {product.competitorPrice > 0 && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Competitor Price</span>
                      <span className="font-medium">${product.competitorPrice.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between text-sm font-semibold pt-2 border-t border-border/50">
                    <span className="flex items-center gap-1">
                      AI Suggested
                      <Info className="h-3 w-3 text-muted-foreground" />
                    </span>
                    <span className="text-primary">${product.recommended_price.toFixed(2)}</span>
                  </div>
                </div>

                {/* Impact analysis section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Price Change</span>
                    <div className={`flex items-center gap-1 font-medium ${isIncrease ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {isIncrease ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {isIncrease ? '+' : ''}${product.priceDiff.toFixed(2)} ({product.percentChange.toFixed(1)}%)
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Potential Impact</span>
                    <span className={`font-medium ${product.potentialRevenue > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      {product.potentialRevenue > 0 ? '+' : ''}${product.potentialRevenue.toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Competitive position indicator */}
                {product.competitorPrice > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Competitive Position</span>
                      <span>
                        {product.competitorPercent > 0 ? '+' : ''}
                        {product.competitorPercent.toFixed(1)}% vs competitor
                      </span>
                    </div>
                    <Progress
                      value={Math.min(Math.max(50 + product.competitorPercent, 0), 100)}
                      className="h-1"
                    />
                  </div>
                )}

                {/* Action buttons with human approval requirement */}
                <div className="flex gap-2">
                  <Button 
                    className="flex-1 transition-all duration-200 hover:scale-105" 
                    size="sm"
                    variant="outline"
                    onClick={() => handleReview(product.sku)}
                    disabled={isActionLoading}
                  >
                    {isActionLoading && actionLoading?.action === 'review' ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <Eye className="mr-2 h-4 w-4" />
                    )}
                    Review
                  </Button>
                  <Button 
                    className="flex-1 transition-all duration-200 hover:scale-105" 
                    size="sm"
                    onClick={() => handleApprove(product.sku)}
                    disabled={isActionLoading}
                  >
                    {isActionLoading && actionLoading?.action === 'approve' ? (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                      <CheckCircle className="mr-2 h-4 w-4" />
                    )}
                    Approve
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Compliance footer with safety disclaimer */}
      <ComplianceFooter />
    </div>
  );
}
