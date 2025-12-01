import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Shield, Zap, BarChart3, ArrowRight, FileText } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useGetSmartRepriceReport } from '@/hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Public landing page with full viewport-optimized layout featuring hero, features, demo pricing, pricing rules, comprehensive SmartReprice report, and CTA sections with glassmorphism design and responsive spacing.
 */
export default function LandingPage() {
  const { data: report, isLoading: reportLoading } = useGetSmartRepriceReport();

  // Demo data for public view
  const demoProducts = [
    { title: 'Wireless Headphones', current: 99.99, competitor: 89.99, suggested: 94.99 },
    { title: 'Water Bottle', current: 24.99, competitor: 22.99, suggested: 23.99 },
    { title: 'Yoga Mat', current: 29.99, competitor: 27.99, suggested: 28.99 },
  ];

  const features = [
    {
      icon: TrendingUp,
      title: 'Smart Pricing',
      description: 'AI-powered pricing recommendations based on market analysis',
    },
    {
      icon: Shield,
      title: 'Compliance First',
      description: 'Built-in safety checks and human approval requirements',
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Monitor competitor prices and adjust strategies instantly',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Track performance metrics and optimize your portfolio',
    },
  ];

  return (
    <div className="w-full animate-in fade-in duration-700">
      {/* Hero section - full viewport height on desktop */}
      <section className="w-full min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="w-full max-w-7xl mx-auto">
          <div className="max-w-3xl mx-auto space-y-6 lg:space-y-8 text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Optimize Your Product Pricing with AI
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground">
              SmartReprice helps online sellers maximize profits with intelligent pricing recommendations
              for Amazon, eBay, and other marketplaces.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 lg:pt-6">
              <Link to="/login">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 gap-2">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features section - full width with background */}
      <section className="w-full bg-muted/30 px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="w-full max-w-7xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-10 lg:mb-12">Why Choose SmartReprice?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="backdrop-blur-sm bg-card/50 border-border/50 transition-all duration-300 hover:shadow-lg hover:scale-105">
                <CardHeader className="pb-4">
                  <div className="h-12 w-12 lg:h-14 lg:w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 lg:h-7 lg:w-7 text-primary" />
                  </div>
                  <CardTitle className="text-lg lg:text-xl">{feature.title}</CardTitle>
                  <CardDescription className="text-sm lg:text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Demo pricing table - full width */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="w-full max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4">See It In Action</h2>
          <p className="text-center text-muted-foreground mb-8 lg:mb-10 text-base lg:text-lg">
            Example competitor price analysis (read-only demo)
          </p>
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl lg:text-2xl">Pricing Comparison</CardTitle>
              <CardDescription>
                <Badge variant="secondary" className="gap-1">
                  <Shield className="h-3 w-3" />
                  Demo Mode - Sign up to manage your products
                </Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border border-border/50 overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead className="text-base">Product</TableHead>
                      <TableHead className="text-right text-base">Your Price</TableHead>
                      <TableHead className="text-right text-base">Competitor</TableHead>
                      <TableHead className="text-right text-base">AI Suggested</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {demoProducts.map((product) => (
                      <TableRow key={product.title}>
                        <TableCell className="font-medium text-base">{product.title}</TableCell>
                        <TableCell className="text-right text-base">${product.current.toFixed(2)}</TableCell>
                        <TableCell className="text-right text-base">${product.competitor.toFixed(2)}</TableCell>
                        <TableCell className="text-right font-medium text-primary text-base">
                          ${product.suggested.toFixed(2)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing rules demo - full width with background */}
      <section className="w-full bg-muted/30 px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="w-full max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-center mb-4">Intelligent Pricing Rules</h2>
          <p className="text-center text-muted-foreground mb-8 lg:mb-10 text-base lg:text-lg">
            Set custom rules and let AI optimize within your parameters
          </p>
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
            <Card className="backdrop-blur-sm bg-card/50 border-border/50">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg lg:text-xl">Minimum Profit Margin</CardTitle>
                <CardDescription className="text-sm lg:text-base">Ensure profitability on every sale</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl lg:text-4xl font-bold text-primary">15%</div>
                <p className="text-sm lg:text-base text-muted-foreground mt-2">Never price below your cost threshold</p>
              </CardContent>
            </Card>
            <Card className="backdrop-blur-sm bg-card/50 border-border/50">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg lg:text-xl">Maximum Price Change</CardTitle>
                <CardDescription className="text-sm lg:text-base">Control pricing volatility</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl lg:text-4xl font-bold text-primary">±10%</div>
                <p className="text-sm lg:text-base text-muted-foreground mt-2">Gradual adjustments for market stability</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SmartReprice Report Section - full width */}
      <section className="w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="w-full max-w-6xl mx-auto">
          <div className="text-center mb-8 lg:mb-10">
            <div className="inline-flex items-center justify-center gap-2 mb-4">
              <FileText className="h-7 w-7 lg:h-9 lg:w-9 text-primary" />
              <h2 className="text-3xl lg:text-4xl font-bold">About SmartReprice</h2>
            </div>
            <p className="text-muted-foreground text-base lg:text-lg">
              Comprehensive overview of our platform, technology, and impact
            </p>
          </div>
          
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardContent className="pt-8 px-6 lg:px-8">
              {reportLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-5 w-full" />
                  <Skeleton className="h-5 w-5/6" />
                </div>
              ) : report ? (
                <div className="prose prose-sm lg:prose-lg max-w-none dark:prose-invert">
                  {report.split('\n\n').map((paragraph, index) => {
                    // Check if paragraph is a heading (ends with colon or is all caps)
                    const isHeading = paragraph.endsWith(':') || paragraph === paragraph.toUpperCase();
                    
                    if (isHeading) {
                      return (
                        <h3 key={index} className="text-xl lg:text-2xl font-semibold text-foreground mt-8 mb-4 first:mt-0">
                          {paragraph.replace(':', '')}
                        </h3>
                      );
                    }
                    
                    return (
                      <p key={index} className="text-base lg:text-lg text-muted-foreground leading-relaxed mb-5">
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              ) : (
                <p className="text-center text-muted-foreground text-base lg:text-lg">Report not available</p>
              )}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA section - full width with background */}
      <section className="w-full bg-muted/30 px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="w-full max-w-4xl mx-auto text-center">
          <div className="space-y-6 lg:space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Ready to Optimize Your Pricing?</h2>
            <p className="text-lg sm:text-xl lg:text-2xl text-muted-foreground">
              Join sellers who trust SmartReprice for ethical, AI-powered pricing optimization
            </p>
            <Link to="/login">
              <Button size="lg" className="bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all duration-300 gap-2 text-base lg:text-lg px-8 py-6">
                Sign Up Now
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
