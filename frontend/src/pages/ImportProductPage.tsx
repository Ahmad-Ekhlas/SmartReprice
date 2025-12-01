import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Loader2, Download, Plus, AlertCircle, ExternalLink } from 'lucide-react';
import { useAddProduct } from '@/hooks/useQueries';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { toast } from 'sonner';
import type { Product } from '../backend';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

/**
 * Import Product page allowing users to import from marketplace URLs or create products manually with demo data fallback
 */
export default function ImportProductPage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const addProduct = useAddProduct();

  // Import state
  const [importUrl, setImportUrl] = useState('');
  const [importSource, setImportSource] = useState<'amazon' | 'ebay' | 'etsy'>('amazon');
  const [importing, setImporting] = useState(false);

  // Manual entry state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [cost, setCost] = useState('');
  const [sku, setSku] = useState('');
  const [stock, setStock] = useState('');

  const handleImport = async () => {
    if (!importUrl.trim()) {
      toast.error('Please enter a product URL');
      return;
    }

    if (!identity) {
      toast.error('Please log in to import products');
      return;
    }

    setImporting(true);

    try {
      // Simulate HTML parsing with demo data fallback
      await new Promise(resolve => setTimeout(resolve, 2000));

      const demoData = {
        amazon: {
          title: 'Premium Wireless Bluetooth Headphones - Noise Cancelling',
          description: 'Experience superior sound quality with our premium wireless headphones. Features active noise cancellation, 30-hour battery life, comfortable over-ear design, and premium audio drivers. Perfect for music lovers, travelers, and professionals.',
          category: 'Electronics',
          price: 89.99,
          cost: 45.00,
          images: ['headphones-1.jpg', 'headphones-2.jpg', 'headphones-3.jpg'],
        },
        ebay: {
          title: 'Vintage Leather Messenger Bag - Handcrafted',
          description: 'Authentic handcrafted leather messenger bag with vintage styling. Features multiple compartments, adjustable strap, and durable brass hardware. Perfect for professionals and students. Made from genuine full-grain leather.',
          category: 'Accessories',
          price: 129.99,
          cost: 65.00,
          images: ['bag-1.jpg', 'bag-2.jpg'],
        },
        etsy: {
          title: 'Handmade Ceramic Coffee Mug Set - Artisan Crafted',
          description: 'Beautiful set of 4 handmade ceramic coffee mugs. Each piece is unique and crafted by skilled artisans. Microwave and dishwasher safe. Perfect for your morning coffee or as a thoughtful gift.',
          category: 'Home & Kitchen',
          price: 49.99,
          cost: 22.00,
          images: ['mug-1.jpg'],
        },
      };

      const imported = demoData[importSource];
      const generatedSku = `IMP-${importSource.toUpperCase()}-${Date.now()}`;

      const productData: Product = {
        product_id: generatedSku,
        title: imported.title,
        description: imported.description,
        category: imported.category,
        price: imported.price,
        cost: imported.cost,
        sku: generatedSku,
        stock_quantity: BigInt(100),
        images: imported.images,
        competitor_data: undefined,
        imported_from: importSource,
        external_product_id: `EXT-${Date.now()}`,
        status: 'active',
        recommended_price: imported.price * 0.95,
        owner: identity.getPrincipal(),
      };

      await addProduct.mutateAsync(productData);
      toast.success(`Product imported from ${importSource.toUpperCase()} successfully (demo data)`);
      navigate({ to: '/products' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to import product');
      console.error('Import error:', error);
    } finally {
      setImporting(false);
    }
  };

  const handleManualCreate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!identity) {
      toast.error('Please log in to create products');
      return;
    }

    const productData: Product = {
      product_id: sku,
      title,
      description,
      category,
      price: parseFloat(price),
      cost: parseFloat(cost),
      sku,
      stock_quantity: BigInt(parseInt(stock)),
      images: [],
      competitor_data: undefined,
      imported_from: undefined,
      external_product_id: undefined,
      status: 'active',
      recommended_price: parseFloat(price),
      owner: identity.getPrincipal(),
    };

    try {
      await addProduct.mutateAsync(productData);
      toast.success('Product created successfully');
      navigate({ to: '/products' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to create product');
      console.error('Create error:', error);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Import Product</h2>
        <p className="text-muted-foreground mt-1">Import from marketplaces or create manually</p>
      </div>

      {/* Demo mode alert */}
      <Alert className="border-primary/30 bg-primary/5 backdrop-blur-sm">
        <AlertCircle className="h-4 w-4 text-primary" />
        <AlertDescription>
          <strong>Demo Mode:</strong> Product imports use simulated data. Configure API keys in Settings for real marketplace integration.
        </AlertDescription>
      </Alert>

      {/* Import tabs */}
      <Card className="backdrop-blur-sm bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>Import Options</CardTitle>
          <CardDescription>Choose how you want to add your product</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="import" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="import">Import from URL</TabsTrigger>
              <TabsTrigger value="manual">Manual Entry</TabsTrigger>
            </TabsList>

            {/* Import from URL tab */}
            <TabsContent value="import" className="space-y-6 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="marketplace">Marketplace</Label>
                  <Select value={importSource} onValueChange={(v) => setImportSource(v as 'amazon' | 'ebay' | 'etsy')}>
                    <SelectTrigger id="marketplace" className="bg-background/50 backdrop-blur-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="amazon">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          Amazon
                        </div>
                      </SelectItem>
                      <SelectItem value="ebay">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          eBay
                        </div>
                      </SelectItem>
                      <SelectItem value="etsy">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4" />
                          Etsy
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="import-url">Product URL</Label>
                  <Input
                    id="import-url"
                    placeholder={`https://www.${importSource}.com/...`}
                    value={importUrl}
                    onChange={(e) => setImportUrl(e.target.value)}
                    className="bg-background/50 backdrop-blur-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Paste the full product URL from {importSource.charAt(0).toUpperCase() + importSource.slice(1)}
                  </p>
                </div>

                <div className="p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Badge variant="secondary">Demo</Badge>
                    What will be imported
                  </h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Product title and description</li>
                    <li>• Main product image</li>
                    <li>• Current price (if available)</li>
                    <li>• Category information</li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-3">
                    Note: In demo mode, realistic sample data will be used. Real imports require API configuration.
                  </p>
                </div>

                <Button
                  onClick={handleImport}
                  disabled={importing || !importUrl}
                  className="w-full transition-all duration-200 hover:scale-105"
                  size="lg"
                >
                  {importing ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Importing from {importSource.toUpperCase()}...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-5 w-5" />
                      Import Product
                    </>
                  )}
                </Button>
              </div>
            </TabsContent>

            {/* Manual entry tab */}
            <TabsContent value="manual" className="space-y-6 mt-6">
              <form onSubmit={handleManualCreate} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="manual-title">Product Title *</Label>
                    <Input
                      id="manual-title"
                      placeholder="Enter product title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                      className="bg-background/50 backdrop-blur-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual-sku">SKU *</Label>
                    <Input
                      id="manual-sku"
                      placeholder="Enter SKU"
                      value={sku}
                      onChange={(e) => setSku(e.target.value)}
                      required
                      className="bg-background/50 backdrop-blur-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="manual-description">Description *</Label>
                  <Textarea
                    id="manual-description"
                    placeholder="Enter product description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    rows={4}
                    className="bg-background/50 backdrop-blur-sm"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="manual-category">Category *</Label>
                    <Select value={category} onValueChange={setCategory} required>
                      <SelectTrigger id="manual-category" className="bg-background/50 backdrop-blur-sm">
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Electronics">Electronics</SelectItem>
                        <SelectItem value="Home & Kitchen">Home & Kitchen</SelectItem>
                        <SelectItem value="Sports & Outdoors">Sports & Outdoors</SelectItem>
                        <SelectItem value="Office Supplies">Office Supplies</SelectItem>
                        <SelectItem value="Footwear">Footwear</SelectItem>
                        <SelectItem value="Accessories">Accessories</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual-price">Price ($) *</Label>
                    <Input
                      id="manual-price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                      className="bg-background/50 backdrop-blur-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manual-cost">Cost ($) *</Label>
                    <Input
                      id="manual-cost"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={cost}
                      onChange={(e) => setCost(e.target.value)}
                      required
                      className="bg-background/50 backdrop-blur-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="manual-stock">Stock Quantity *</Label>
                  <Input
                    id="manual-stock"
                    type="number"
                    placeholder="0"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                    className="bg-background/50 backdrop-blur-sm"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={addProduct.isPending}
                  className="w-full transition-all duration-200 hover:scale-105"
                  size="lg"
                >
                  {addProduct.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="mr-2 h-5 w-5" />
                      Create Product
                    </>
                  )}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
