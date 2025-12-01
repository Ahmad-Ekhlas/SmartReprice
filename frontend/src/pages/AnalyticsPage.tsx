import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetAllProducts } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, TrendingUp, TrendingDown, Package, DollarSign } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

/**
 * Analytics Dashboard with simulated glass-style charts for price history, category performance, conversion rates, and inventory forecast
 */
export default function AnalyticsPage() {
  const { data: products, isLoading, error } = useGetAllProducts();

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
          <p className="text-muted-foreground mt-1">Insights and performance metrics</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <Skeleton className="h-6 w-48" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-64 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
          <p className="text-muted-foreground mt-1">Insights and performance metrics</p>
        </div>
        <Alert variant="destructive" className="backdrop-blur-sm">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Failed to load analytics data. Please try again.</AlertDescription>
        </Alert>
      </div>
    );
  }

  // Generate simulated price history data
  const priceHistoryData = Array.from({ length: 30 }, (_, i) => ({
    day: `Day ${i + 1}`,
    avgPrice: 45 + Math.random() * 20,
    recommended: 50 + Math.random() * 15,
  }));

  // Generate category performance data
  const categoryData = [
    { category: 'Electronics', revenue: 12500, units: 145 },
    { category: 'Home & Kitchen', revenue: 8900, units: 220 },
    { category: 'Sports', revenue: 6700, units: 180 },
    { category: 'Office', revenue: 5400, units: 95 },
    { category: 'Footwear', revenue: 9200, units: 160 },
  ];

  // Generate conversion rate simulation data
  const conversionData = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    rate: 2.5 + Math.random() * 2,
    optimized: 3.5 + Math.random() * 1.5,
  }));

  // Generate inventory forecast data
  const forecastData = Array.from({ length: 8 }, (_, i) => ({
    week: `Week ${i + 1}`,
    current: 500 - i * 40 + Math.random() * 50,
    forecast: 450 - i * 35 + Math.random() * 40,
  }));

  // Calculate summary metrics
  const totalRevenue = categoryData.reduce((sum, cat) => sum + cat.revenue, 0);
  const totalUnits = categoryData.reduce((sum, cat) => sum + cat.units, 0);
  const avgConversion = conversionData.reduce((sum, d) => sum + d.rate, 0) / conversionData.length;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>
        <p className="text-muted-foreground mt-1">Insights and performance metrics</p>
      </div>

      {/* Summary metrics */}
      <div className="grid gap-6 md:grid-cols-4">
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Simulated data</p>
          </CardContent>
        </Card>
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Units Sold</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUnits}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all categories</p>
          </CardContent>
        </Card>
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Conversion</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgConversion.toFixed(2)}%</div>
            <p className="text-xs text-muted-foreground mt-1">Simulated rate</p>
          </CardContent>
        </Card>
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products?.length || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">Active listings</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Price History Chart */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Price History</CardTitle>
            <CardDescription>Average price trends over the last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={priceHistoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
                <XAxis dataKey="day" stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(var(--card))',
                    border: '1px solid oklch(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="avgPrice" stroke="oklch(var(--chart-1))" name="Avg Price" strokeWidth={2} />
                <Line type="monotone" dataKey="recommended" stroke="oklch(var(--chart-2))" name="AI Recommended" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Category Performance Chart */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Category Performance</CardTitle>
            <CardDescription>Revenue and units sold by category</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
                <XAxis dataKey="category" stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(var(--card))',
                    border: '1px solid oklch(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="revenue" fill="oklch(var(--chart-3))" name="Revenue ($)" />
                <Bar dataKey="units" fill="oklch(var(--chart-4))" name="Units Sold" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Conversion Rate Simulation Chart */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Conversion Rate Simulation</CardTitle>
            <CardDescription>Current vs optimized conversion rates</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
                <XAxis dataKey="month" stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(var(--card))',
                    border: '1px solid oklch(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Area type="monotone" dataKey="rate" stroke="oklch(var(--chart-1))" fill="oklch(var(--chart-1) / 0.2)" name="Current Rate (%)" />
                <Area type="monotone" dataKey="optimized" stroke="oklch(var(--chart-2))" fill="oklch(var(--chart-2) / 0.2)" name="Optimized Rate (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Inventory Forecast Chart */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Inventory Forecast</CardTitle>
            <CardDescription>Projected inventory levels for next 8 weeks</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(var(--border))" />
                <XAxis dataKey="week" stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="oklch(var(--muted-foreground))" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'oklch(var(--card))',
                    border: '1px solid oklch(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="current" stroke="oklch(var(--chart-5))" name="Current Trend" strokeWidth={2} />
                <Line type="monotone" dataKey="forecast" stroke="oklch(var(--chart-3))" name="AI Forecast" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Disclaimer */}
      <Alert className="backdrop-blur-sm bg-card/50 border-border/50">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="text-sm">
          <strong>Note:</strong> All charts display simulated data for demonstration purposes. Real analytics require integration with your marketplace accounts and sales data.
        </AlertDescription>
      </Alert>
    </div>
  );
}
