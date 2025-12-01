import { useState, useEffect } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Loader2, Save, ArrowLeft, Sparkles, Upload, X, Download, ExternalLink, AlertCircle } from 'lucide-react';
import { useGetProduct, useAddProduct, useUpdateProduct, useGetSettings } from '@/hooks/useQueries';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';

/**
 * Product form page for creating and editing product listings with AI generation, image management, marketplace import, and direct publishing features
 */
export default function ProductFormPage() {
  const navigate = useNavigate();
  const params = useParams({ strict: false });
  const sku = params?.sku;
  const isEditMode = !!sku;
  const { identity } = useInternetIdentity();

  const { data: existingProduct, isLoading: loadingProduct } = useGetProduct(sku || '');
  const { data: settings } = useGetSettings();
  const addProduct = useAddProduct();
  const updateProduct = useUpdateProduct();

  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [cost, setCost] = useState('');
  const [skuValue, setSkuValue] = useState('');
  const [stock, setStock] = useState('');
  const [status, setStatus] = useState('active');
  const [images, setImages] = useState<string[]>([]);
  const [importedFrom, setImportedFrom] = useState<string | undefined>(undefined);
  
  // AI generation state
  const [aiDialogOpen, setAiDialogOpen] = useState(false);
  const [aiProductName, setAiProductName] = useState('');
  const [aiFeatures, setAiFeatures] = useState('');
  const [aiTone, setAiTone] = useState('seo');
  const [aiGenerating, setAiGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<{ title: string; description: string } | null>(null);
  
  // Import state
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importUrl, setImportUrl] = useState('');
  const [importSource, setImportSource] = useState<'amazon' | 'ebay'>('amazon');
  const [importing, setImporting] = useState(false);

  // Publishing state
  const [publishing, setPublishing] = useState(false);

  // Check if API keys are configured
  const hasAmazonKey = false; // In production, check if settings has valid Amazon API key
  const hasEbayKey = false; // In production, check if settings has valid eBay API key

  // Load existing product data in edit mode
  useEffect(() => {
    if (existingProduct) {
      setTitle(existingProduct.title);
      setDescription(existingProduct.description);
      setCategory(existingProduct.category);
      setPrice(existingProduct.price.toString());
      setCost(existingProduct.cost.toString());
      setSkuValue(existingProduct.sku);
      setStock(existingProduct.stock_quantity.toString());
      setStatus(existingProduct.status);
      setImages(existingProduct.images);
      setImportedFrom(existingProduct.imported_from);
    }
  }, [existingProduct]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!identity) {
      toast.error('Please log in to save products');
      return;
    }

    const productData: Product = {
      product_id: skuValue,
      title,
      description,
      category,
      price: parseFloat(price),
      cost: parseFloat(cost),
      sku: skuValue,
      stock_quantity: BigInt(parseInt(stock)),
      images,
      competitor_data: undefined,
      imported_from: importedFrom,
      external_product_id: undefined,
      status,
      recommended_price: parseFloat(price),
      owner: identity.getPrincipal(),
    };

    try {
      if (isEditMode) {
        await updateProduct.mutateAsync({ sku: sku!, product: productData });
        toast.success('Product updated successfully');
      } else {
        await addProduct.mutateAsync(productData);
        toast.success('Product created successfully');
      }
      navigate({ to: '/products' });
    } catch (error: any) {
      toast.error(error.message || 'Failed to save product');
      console.error('Save error:', error);
    }
  };

  const handleAiGenerate = async () => {
    if (!aiProductName.trim()) {
      toast.error('Please enter a product name');
      return;
    }

    setAiGenerating(true);
    
    // Simulate AI generation (in production, this would call an AI service)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const toneStyles = {
      seo: {
        title: `${aiProductName} - Premium Quality | Best Price`,
        description: `Discover the best ${aiProductName} on the market. ${aiFeatures}. Shop now for unbeatable prices and fast shipping. Perfect for anyone looking for quality and value.`,
      },
      technical: {
        title: `${aiProductName} - Technical Specifications`,
        description: `Technical overview: ${aiProductName}. Key specifications include: ${aiFeatures}. Engineered for performance and reliability.`,
      },
      friendly: {
        title: `Amazing ${aiProductName} You'll Love!`,
        description: `Hey there! Looking for a great ${aiProductName}? You've found it! ${aiFeatures}. We think you're going to love this one!`,
      },
      minimalist: {
        title: aiProductName,
        description: `${aiProductName}. ${aiFeatures}.`,
      },
    };

    const generated = toneStyles[aiTone as keyof typeof toneStyles];
    setGeneratedContent(generated);
    setAiGenerating(false);
    toast.success('AI content generated successfully');
  };

  const handleApplyGenerated = () => {
    if (generatedContent) {
      setTitle(generatedContent.title);
      setDescription(generatedContent.description);
      setAiDialogOpen(false);
      setGeneratedContent(null);
      toast.success('Content applied to product');
    }
  };

  const handleImport = async () => {
    if (!importUrl.trim()) {
      toast.error('Please enter a product URL');
      return;
    }

    setImporting(true);
    
    // Simulate import (in production, this would call marketplace APIs or use demo data)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Demo data based on source
    const demoData = {
      amazon: {
        title: 'Imported Amazon Product - Wireless Earbuds',
        description: 'Premium wireless earbuds with active noise cancellation, imported from Amazon marketplace. Features include: 30-hour battery life, IPX7 water resistance, and premium sound quality.',
        category: 'Electronics',
        price: '79.99',
        cost: '45.00',
        images: ['amazon-product-1.jpg', 'amazon-product-2.jpg'],
      },
      ebay: {
        title: 'Imported eBay Product - Vintage Watch',
        description: 'Classic vintage watch in excellent condition, imported from eBay marketplace. Features include: automatic movement, stainless steel case, and leather strap.',
        category: 'Accessories',
        price: '149.99',
        cost: '85.00',
        images: ['ebay-product-1.jpg'],
      },
    };

    const imported = demoData[importSource];
    setTitle(imported.title);
    setDescription(imported.description);
    setCategory(imported.category);
    setPrice(imported.price);
    setCost(imported.cost);
    setImages(imported.images);
    setImportedFrom(importSource);
    
    setImporting(false);
    setImportDialogOpen(false);
    toast.success(`Product imported from ${importSource.toUpperCase()} (demo data)`);
  };

  const handlePublish = async (marketplace: 'amazon' | 'ebay') => {
    if (!isEditMode) {
      toast.error('Please save the product before publishing');
      return;
    }

    setPublishing(true);
    
    // Simulate publishing (in production, this would call marketplace APIs)
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setPublishing(false);
    toast.success(`Product published to ${marketplace.toUpperCase()} successfully`);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      // In production, upload to blob storage and get keys
      const newImages = Array.from(files).map(file => file.name);
      setImages([...images, ...newImages]);
      toast.success(`${newImages.length} image(s) added`);
    }
  };

  const removeImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
    toast.success('Image removed');
  };

  if (loadingProduct && isEditMode) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate({ to: '/products' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>
        <Card className="backdrop-blur-sm bg-card/50">
          <CardHeader>
            <div className="h-8 w-48 bg-muted animate-pulse rounded" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-16 bg-muted animate-pulse rounded" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate({ to: '/products' })}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              {isEditMode ? 'Edit Product' : 'New Product Listing'}
            </h2>
            <p className="text-muted-foreground mt-1">
              {isEditMode ? 'Update product information' : 'Create a new product listing'}
            </p>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Dialog open={aiDialogOpen} onOpenChange={setAiDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="transition-all duration-200 hover:scale-105">
                <Sparkles className="mr-2 h-4 w-4" />
                AI Generate
              </Button>
            </DialogTrigger>
            <DialogContent className="backdrop-blur-sm max-w-2xl">
              <DialogHeader>
                <DialogTitle>Generate Listing with AI</DialogTitle>
                <DialogDescription>
                  Provide product details and select a tone to generate optimized listing content
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="ai-product-name">Product Name *</Label>
                  <Input
                    id="ai-product-name"
                    placeholder="e.g., Wireless Bluetooth Headphones"
                    value={aiProductName}
                    onChange={(e) => setAiProductName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ai-features">Key Features</Label>
                  <Textarea
                    id="ai-features"
                    placeholder="e.g., Noise cancellation, 30-hour battery, comfortable fit"
                    value={aiFeatures}
                    onChange={(e) => setAiFeatures(e.target.value)}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ai-tone">Tone</Label>
                  <Select value={aiTone} onValueChange={setAiTone}>
                    <SelectTrigger id="ai-tone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="seo">SEO Optimized</SelectItem>
                      <SelectItem value="technical">Technical</SelectItem>
                      <SelectItem value="friendly">Friendly</SelectItem>
                      <SelectItem value="minimalist">Minimalist</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {generatedContent && (
                  <div className="space-y-4 p-4 rounded-lg bg-background/50 backdrop-blur-sm border border-border/50">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">Generated Content Preview</h4>
                      <Badge variant="secondary">Suggestion Only</Badge>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <Label className="text-xs text-muted-foreground">Title</Label>
                        <p className="text-sm mt-1">{generatedContent.title}</p>
                      </div>
                      <div>
                        <Label className="text-xs text-muted-foreground">Description</Label>
                        <p className="text-sm mt-1">{generatedContent.description}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    onClick={handleAiGenerate}
                    disabled={aiGenerating || !aiProductName}
                    className="flex-1"
                    variant="outline"
                  >
                    {aiGenerating ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Content
                      </>
                    )}
                  </Button>
                  {generatedContent && (
                    <Button
                      onClick={handleApplyGenerated}
                      className="flex-1"
                    >
                      Apply to Product
                    </Button>
                  )}
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={importDialogOpen} onOpenChange={setImportDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="transition-all duration-200 hover:scale-105">
                <Download className="mr-2 h-4 w-4" />
                Import
              </Button>
            </DialogTrigger>
            <DialogContent className="backdrop-blur-sm">
              <DialogHeader>
                <DialogTitle>Import from Marketplace</DialogTitle>
                <DialogDescription>
                  Import product data from Amazon or eBay
                </DialogDescription>
              </DialogHeader>
              
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Demo mode: Using sample data. Configure API keys in Settings for real imports.
                </AlertDescription>
              </Alert>

              <Tabs value={importSource} onValueChange={(v) => setImportSource(v as 'amazon' | 'ebay')}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="amazon">Amazon</TabsTrigger>
                  <TabsTrigger value="ebay">eBay</TabsTrigger>
                </TabsList>
                <TabsContent value="amazon" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amazon-url">Amazon Product URL</Label>
                    <Input
                      id="amazon-url"
                      placeholder="https://www.amazon.com/..."
                      value={importUrl}
                      onChange={(e) => setImportUrl(e.target.value)}
                    />
                  </div>
                </TabsContent>
                <TabsContent value="ebay" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="ebay-url">eBay Product URL</Label>
                    <Input
                      id="ebay-url"
                      placeholder="https://www.ebay.com/..."
                      value={importUrl}
                      onChange={(e) => setImportUrl(e.target.value)}
                    />
                  </div>
                </TabsContent>
              </Tabs>
              <Button
                onClick={handleImport}
                disabled={importing || !importUrl}
                className="w-full"
              >
                {importing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Importing...
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Import Product (Demo)
                  </>
                )}
              </Button>
            </DialogContent>
          </Dialog>

          {/* Publishing buttons - only show in edit mode and when API keys are configured */}
          {isEditMode && (hasAmazonKey || hasEbayKey) && (
            <>
              {hasAmazonKey && (
                <Button
                  variant="outline"
                  onClick={() => handlePublish('amazon')}
                  disabled={publishing}
                  className="transition-all duration-200 hover:scale-105"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Publish to Amazon
                </Button>
              )}
              {hasEbayKey && (
                <Button
                  variant="outline"
                  onClick={() => handlePublish('ebay')}
                  disabled={publishing}
                  className="transition-all duration-200 hover:scale-105"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Publish to eBay
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Import source badge */}
      {importedFrom && (
        <Alert className="backdrop-blur-sm bg-card/50 border-border/50">
          <Download className="h-4 w-4" />
          <AlertDescription>
            This product was imported from <strong>{importedFrom.toUpperCase()}</strong>
          </AlertDescription>
        </Alert>
      )}

      {/* Product form */}
      <form onSubmit={handleSubmit}>
        <Card className="backdrop-blur-sm bg-card/50 border-border/50">
          <CardHeader>
            <CardTitle>Product Information</CardTitle>
            <CardDescription>Enter the details for your product listing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic information */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="title">Product Title *</Label>
                <Input
                  id="title"
                  placeholder="Enter product title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="bg-background/50 backdrop-blur-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sku">SKU *</Label>
                <Input
                  id="sku"
                  placeholder="Enter SKU"
                  value={skuValue}
                  onChange={(e) => setSkuValue(e.target.value)}
                  required
                  disabled={isEditMode}
                  className="bg-background/50 backdrop-blur-sm"
                />
                {isEditMode && (
                  <p className="text-xs text-muted-foreground">SKU cannot be changed after creation</p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                placeholder="Enter product description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
                rows={4}
                className="bg-background/50 backdrop-blur-sm"
              />
            </div>

            <Separator className="bg-border/50" />

            {/* Pricing and inventory */}
            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select value={category} onValueChange={setCategory} required>
                  <SelectTrigger id="category" className="bg-background/50 backdrop-blur-sm">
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
                <Label htmlFor="price">Price ($) *</Label>
                <Input
                  id="price"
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
                <Label htmlFor="cost">Cost ($) *</Label>
                <Input
                  id="cost"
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

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="stock">Stock Quantity *</Label>
                <Input
                  id="stock"
                  type="number"
                  placeholder="0"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  required
                  className="bg-background/50 backdrop-blur-sm"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger id="status" className="bg-background/50 backdrop-blur-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator className="bg-border/50" />

            {/* Image management */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Product Images</Label>
                <p className="text-xs text-muted-foreground">Upload multiple images for your product</p>
              </div>
              <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
                {images.map((image, index) => (
                  <div
                    key={index}
                    className="relative group aspect-square rounded-lg border-2 border-dashed border-border/50 bg-background/30 backdrop-blur-sm overflow-hidden transition-all duration-200 hover:border-primary/50"
                  >
                    <div className="absolute inset-0 flex items-center justify-center p-4">
                      <p className="text-xs text-center text-muted-foreground break-all">
                        {image}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
                      onClick={() => removeImage(index)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
                <label className="aspect-square rounded-lg border-2 border-dashed border-border/50 bg-background/30 backdrop-blur-sm hover:bg-background/50 hover:border-primary/50 transition-all cursor-pointer flex items-center justify-center">
                  <div className="text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Upload</p>
                  </div>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>
              <p className="text-xs text-muted-foreground">
                Tip: Add multiple high-quality images to improve your listing
              </p>
            </div>

            <Separator className="bg-border/50" />

            {/* Submit button */}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate({ to: '/products' })}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={addProduct.isPending || updateProduct.isPending}
                className="transition-all duration-200 hover:scale-105"
              >
                {(addProduct.isPending || updateProduct.isPending) ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    {isEditMode ? 'Update Product' : 'Create Product'}
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>

      {/* Compliance footer */}
      <div className="text-center text-xs text-muted-foreground">
        <p>AI-generated content is for suggestion only and requires human review before use.</p>
      </div>
    </div>
  );
}
