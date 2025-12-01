import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllProducts } from '@/hooks/useQueries';
import { Package, TrendingUp, TrendingDown, DollarSign, AlertCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import ComplianceBadge from '@/components/ComplianceBadge';
import ComplianceFooter from '@/components/ComplianceFooter';

/**
 * Dashboard page component displaying portfolio overview and key metrics with compliance badge and safety disclaimers for transparency
 */
export default function DashboardPage() {
  const { data: products, isLoading, error } = useGetAllProducts();

  // Loading state with skeleton placeholders
  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground mt-1">Overview of your product portfolio</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="backdrop-blur-sm bg-card/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16 mb-2" />
                <Skeleton className="h-3 w-32" />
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
          <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
          <p className="text-muted-foreground mt-1">Overview of your product portfolio</p>
        </div>
        <Alert variant="destructive" className="backdrop-blur-sm">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Failed to load dashboard data. Please try again.</AlertDescription>
        </Alert>
      </div>
    );
  }

  // Calculate key metrics from product data
  const totalProducts = products?.length || 0;
  const totalValue = products?.reduce((sum, p) => sum + p.price * Number(p.stock_quantity), 0) || 0;
  const avgPrice = totalProducts > 0 ? products!.reduce((sum, p) => sum + p.price, 0) / totalProducts : 0;
  
  // Parse competitor prices from competitor_data (format: "Competitor price: $XX.XX")
  const getCompetitorPrice = (competitorData?: string): number => {
    if (!competitorData) return 0;
    const match = competitorData.match(/\$?(\d+\.?\d*)/);
    return match ? parseFloat(match[1]) : 0;
  };
  
  const productsAboveCompetitor = products?.filter((p) => {
    const competitorPrice = getCompetitorPrice(p.competitor_data);
    return competitorPrice > 0 && p.price > competitorPrice;
  }).length || 0;
  
  const productsBelowCompetitor = products?.filter((p) => {
    const competitorPrice = getCompetitorPrice(p.competitor_data);
    return competitorPrice > 0 && p.price < competitorPrice;
  }).length || 0;

  // Metric cards configuration
  const stats = [
    {
      title: 'Total Products',
      value: totalProducts.toString(),
      description: 'Active listings',
      icon: Package,
    },
    {
      title: 'Portfolio Value',
      value: `$${totalValue.toFixed(2)}`,
      description: 'Total inventory value',
      icon: DollarSign,
    },
    {
      title: 'Average Price',
      value: `$${avgPrice.toFixed(2)}`,
      description: 'Across all products',
      icon: TrendingUp,
    },
    {
      title: 'Price Position',
      value: `${productsAboveCompetitor}/${productsBelowCompetitor}`,
      description: 'Above/Below competitor',
      icon: TrendingDown,
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of your product portfolio</p>
      </div>

      {/* Compliance badge showing ethical practices */}
      <ComplianceBadge />

      {/* Key metrics grid with glassmorphism cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card 
            key={stat.title} 
            className="backdrop-blur-sm bg-card/50 border-border/50 transition-all duration-300 hover:shadow-lg hover:scale-105"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent activity and pricing insights */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent activity card */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates to your products</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {products?.slice(0, 5).map((product) => (
                <div 
                  key={product.sku} 
                  className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80"
                >
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{product.title}</p>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">${product.price.toFixed(2)}</p>
                    <p className="text-xs text-muted-foreground">{Number(product.stock_quantity)} in stock</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pricing insights card with AI recommendations */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Pricing Insights</CardTitle>
            <CardDescription>AI-suggested optimization opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {products
                ?.filter((p) => Math.abs(p.price - p.recommended_price) > 1)
                .slice(0, 5)
                .map((product) => {
                  const diff = product.recommended_price - product.price;
                  const isIncrease = diff > 0;
                  return (
                    <div 
                      key={product.sku} 
                      className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80"
                    >
                      <div className="space-y-1">
                        <p className="text-sm font-medium leading-none">{product.title}</p>
                        <p className="text-sm text-muted-foreground">
                          Current: ${product.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className={`flex items-center gap-1 text-sm font-medium ${isIncrease ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                          {isIncrease ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                          ${Math.abs(diff).toFixed(2)}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          AI Rec: ${product.recommended_price.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance footer with safety disclaimer */}
      <ComplianceFooter />
    </div>
  );
}
