import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Slider } from '@/components/ui/slider';
import { useTheme } from 'next-themes';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Moon, Sun, Monitor, Save, Loader2 } from 'lucide-react';
import { useGetSettings, useUpdateSettings } from '@/hooks/useQueries';
import { toast } from 'sonner';
import type { Settings } from '../backend';
import { Skeleton } from '@/components/ui/skeleton';

/**
 * Settings page component with full persistence for profit margin, marketplace integration, notifications, automatic optimization, and competitor tracking settings
 */
export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { data: settings, isLoading } = useGetSettings();
  const updateSettings = useUpdateSettings();

  // Local state for settings form
  const [profitMargin, setProfitMargin] = useState(15);
  const [amazonEnabled, setAmazonEnabled] = useState(false);
  const [ebayEnabled, setEbayEnabled] = useState(false);
  const [etsyEnabled, setEtsyEnabled] = useState(false);
  const [priceChanges, setPriceChanges] = useState(true);
  const [competitorUpdates, setCompetitorUpdates] = useState(true);
  const [optimizationResults, setOptimizationResults] = useState(true);
  const [automaticOptimization, setAutomaticOptimization] = useState(false);
  const [trackingFrequency, setTrackingFrequency] = useState(24);
  const [trackingSource, setTrackingSource] = useState('demo');
  const [amazonApiKey, setAmazonApiKey] = useState('');
  const [ebayApiKey, setEbayApiKey] = useState('');

  // Load settings from backend when available
  useEffect(() => {
    if (settings) {
      setProfitMargin(settings.profit_margin);
      setAmazonEnabled(settings.marketplace_integration.amazon_enabled);
      setEbayEnabled(settings.marketplace_integration.ebay_enabled);
      setEtsyEnabled(settings.marketplace_integration.etsy_enabled);
      setPriceChanges(settings.notifications.price_changes);
      setCompetitorUpdates(settings.notifications.competitor_updates);
      setOptimizationResults(settings.notifications.optimization_results);
      setAutomaticOptimization(settings.automatic_optimization);
      setTrackingFrequency(Number(settings.competitor_tracking.frequency));
      setTrackingSource(settings.competitor_tracking.source);
    }
  }, [settings]);

  const handleSaveSettings = async () => {
    const newSettings: Settings = {
      profit_margin: profitMargin,
      marketplace_integration: {
        amazon_enabled: amazonEnabled,
        ebay_enabled: ebayEnabled,
        etsy_enabled: etsyEnabled,
      },
      notifications: {
        price_changes: priceChanges,
        competitor_updates: competitorUpdates,
        optimization_results: optimizationResults,
      },
      automatic_optimization: automaticOptimization,
      competitor_tracking: {
        frequency: BigInt(trackingFrequency),
        source: trackingSource,
      },
    };

    try {
      await updateSettings.mutateAsync(newSettings);
      toast.success('Settings saved successfully');
    } catch (error) {
      toast.error('Failed to save settings');
      console.error('Settings save error:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground mt-1">Manage your application preferences</p>
        </div>
        <div className="grid gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="backdrop-blur-sm bg-card/50">
              <CardHeader>
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-64" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground mt-1">Manage your application preferences</p>
        </div>
        <Button
          onClick={handleSaveSettings}
          disabled={updateSettings.isPending}
          className="transition-all duration-200 hover:scale-105"
        >
          {updateSettings.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Settings
            </>
          )}
        </Button>
      </div>

      <div className="grid gap-6">
        {/* Appearance settings with glassmorphism */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Customize how SmartReprice looks on your device</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="theme">Theme</Label>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger id="theme" className="bg-background/50 backdrop-blur-sm">
                  <SelectValue placeholder="Select theme" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4" />
                      Light
                    </div>
                  </SelectItem>
                  <SelectItem value="dark">
                    <div className="flex items-center gap-2">
                      <Moon className="h-4 w-4" />
                      Dark
                    </div>
                  </SelectItem>
                  <SelectItem value="system">
                    <div className="flex items-center gap-2">
                      <Monitor className="h-4 w-4" />
                      System
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Pricing settings */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Pricing Settings</CardTitle>
            <CardDescription>Configure pricing optimization preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="auto-optimize">Automatic Optimization</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically apply recommended prices (requires approval)
                </p>
              </div>
              <Switch
                id="auto-optimize"
                checked={automaticOptimization}
                onCheckedChange={setAutomaticOptimization}
              />
            </div>
            <Separator className="bg-border/50" />
            <div className="space-y-2">
              <Label htmlFor="profit-margin">Profit Margin (%): {profitMargin}%</Label>
              <Slider
                id="profit-margin"
                min={0}
                max={100}
                step={1}
                value={[profitMargin]}
                onValueChange={(value) => setProfitMargin(value[0])}
                className="py-4"
              />
              <p className="text-xs text-muted-foreground">
                This margin will be enforced during price optimization
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Competitor tracking settings */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Competitor Price Tracking</CardTitle>
            <CardDescription>Configure competitor monitoring preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="tracking-frequency">
                Tracking Frequency: Every {trackingFrequency} hours
              </Label>
              <Slider
                id="tracking-frequency"
                min={1}
                max={168}
                step={1}
                value={[trackingFrequency]}
                onValueChange={(value) => setTrackingFrequency(value[0])}
                className="py-4"
              />
              <p className="text-xs text-muted-foreground">
                How often to check competitor prices (1-168 hours)
              </p>
            </div>
            <Separator className="bg-border/50" />
            <div className="space-y-2">
              <Label htmlFor="tracking-source">Data Source</Label>
              <Select value={trackingSource} onValueChange={setTrackingSource}>
                <SelectTrigger id="tracking-source" className="bg-background/50 backdrop-blur-sm">
                  <SelectValue placeholder="Select data source" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="demo">Demo Data</SelectItem>
                  <SelectItem value="amazon">Amazon</SelectItem>
                  <SelectItem value="ebay">eBay</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Marketplace integration */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Marketplace Integration</CardTitle>
            <CardDescription>Enable marketplace scraping and connect API keys</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="amazon-enabled">Amazon Scraping</Label>
                <p className="text-sm text-muted-foreground">
                  Enable Amazon marketplace data collection
                </p>
              </div>
              <Switch
                id="amazon-enabled"
                checked={amazonEnabled}
                onCheckedChange={setAmazonEnabled}
              />
            </div>
            <Separator className="bg-border/50" />
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="ebay-enabled">eBay Scraping</Label>
                <p className="text-sm text-muted-foreground">
                  Enable eBay marketplace data collection
                </p>
              </div>
              <Switch
                id="ebay-enabled"
                checked={ebayEnabled}
                onCheckedChange={setEbayEnabled}
              />
            </div>
            <Separator className="bg-border/50" />
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="etsy-enabled">Etsy Scraping</Label>
                <p className="text-sm text-muted-foreground">
                  Enable Etsy marketplace data collection
                </p>
              </div>
              <Switch
                id="etsy-enabled"
                checked={etsyEnabled}
                onCheckedChange={setEtsyEnabled}
              />
            </div>
            <Separator className="bg-border/50" />
            <div className="space-y-2">
              <Label htmlFor="amazon-key">Amazon API Key (Optional)</Label>
              <Input
                id="amazon-key"
                type="password"
                placeholder="Enter your Amazon API key"
                value={amazonApiKey}
                onChange={(e) => setAmazonApiKey(e.target.value)}
                className="bg-background/50 backdrop-blur-sm"
              />
              <p className="text-xs text-muted-foreground">
                Required for direct publishing to Amazon
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ebay-key">eBay API Key (Optional)</Label>
              <Input
                id="ebay-key"
                type="password"
                placeholder="Enter your eBay API key"
                value={ebayApiKey}
                onChange={(e) => setEbayApiKey(e.target.value)}
                className="bg-background/50 backdrop-blur-sm"
              />
              <p className="text-xs text-muted-foreground">
                Required for direct publishing to eBay
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notification settings */}
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Manage how you receive updates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="price-changes">Price Change Alerts</Label>
                <p className="text-sm text-muted-foreground">
                  Get notified when prices change
                </p>
              </div>
              <Switch
                id="price-changes"
                checked={priceChanges}
                onCheckedChange={setPriceChanges}
              />
            </div>
            <Separator className="bg-border/50" />
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="competitor-updates">Competitor Updates</Label>
                <p className="text-sm text-muted-foreground">
                  Alert when competitor prices change
                </p>
              </div>
              <Switch
                id="competitor-updates"
                checked={competitorUpdates}
                onCheckedChange={setCompetitorUpdates}
              />
            </div>
            <Separator className="bg-border/50" />
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 backdrop-blur-sm transition-all duration-200 hover:bg-background/80">
              <div className="space-y-0.5">
                <Label htmlFor="optimization-results">Optimization Results</Label>
                <p className="text-sm text-muted-foreground">
                  Receive notifications about optimization outcomes
                </p>
              </div>
              <Switch
                id="optimization-results"
                checked={optimizationResults}
                onCheckedChange={setOptimizationResults}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
