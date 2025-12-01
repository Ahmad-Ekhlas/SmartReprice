import { useState } from 'react';
import { useGetAllProducts, useDeleteProduct, useActor } from '@/hooks/useQueries';
import { useNavigate } from '@tanstack/react-router';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle, Search, TrendingUp, TrendingDown, Info, Plus, Edit, Trash2, Eye, CheckCircle, Package, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import ComplianceFooter from '@/components/ComplianceFooter';
import { toast } from 'sonner';

/**
 * Products page with full CRUD operations, search, filtering, image thumbnails, and actionable Review/Approve buttons
 */
export default function ProductsPage() {
  const navigate = useNavigate();
  const { data: products, isLoading, error } = useGetAllProducts();
  const deleteProduct = useDeleteProduct();
  const { actor } = useActor();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<{ sku: string; action: 'review' | 'approve' } | null>(null);

  const handleDelete = async () => {
    if (!productToDelete) return;
    
    try {
      await deleteProduct.mutateAsync(productToDelete);
      toast.success('Product deleted successfully');
      setDeleteDialogOpen(false);
      setProductToDelete(null);
    } catch (error) {
      toast.error('Failed to delete product');
      console.error('Delete error:', error);
    }
  };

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
          <h2 className="text-3xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground mt-1">Manage your product listings</p>
        </div>
        <Card className="backdrop-blur-sm bg-card/50">
          <CardHeader>
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-64" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Error state with user-friendly message
  if (error) {
    return (
      <div className="space-y-8 animate-in fade-in duration-500">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground mt-1">Manage your product listings</p>
        </div>
        <Alert variant="destructive" className="backdrop-blur-sm">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>Failed to load products. Please try again.</AlertDescription>
        </Alert>
      </div>
    );
  }

  // Extract unique categories for filter dropdown
  const categories = ['all', ...new Set(products?.map((p) => p.category) || [])];

  // Filter products based on search term and category
  const filteredProducts = products?.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Products</h2>
          <p className="text-muted-foreground mt-1">Manage your product listings</p>
        </div>
        <Button
          onClick={() => navigate({ to: '/products/new' })}
          className="transition-all duration-200 hover:scale-105"
        >
          <Plus className="mr-2 h-4 w-4" />
          New Listing
        </Button>
      </div>

      {/* AI recommendation disclaimer */}
      <Alert className="border-primary/30 bg-primary/5 backdrop-blur-sm">
        <Info className="h-4 w-4 text-primary" />
        <AlertDescription className="text-sm">
          <strong>Suggestions Only:</strong> All recommended prices are AI-generated suggestions that require your review and approval before implementation.
        </AlertDescription>
      </Alert>

      {/* Product inventory card with glassmorphism */}
      <Card className="backdrop-blur-sm bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>Product Inventory</CardTitle>
          <CardDescription>
            {filteredProducts?.length || 0} products found
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Search and filter controls */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-background/50 backdrop-blur-sm transition-all duration-200 focus:bg-background/80"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[200px] bg-background/50 backdrop-blur-sm">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Product table with glassmorphism styling */}
          <div className="rounded-lg border border-border/50 overflow-hidden backdrop-blur-sm bg-background/30">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30 hover:bg-muted/50">
                  <TableHead>Image</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead className="text-right">Current Price</TableHead>
                  <TableHead className="text-right">AI Suggested</TableHead>
                  <TableHead className="text-right">Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts && filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => {
                    const priceDiff = product.recommended_price - product.price;
                    const isPriceIncrease = priceDiff > 0;
                    const firstImage = product.images[0];
                    const isActionLoading = actionLoading?.sku === product.sku;
                    
                    return (
                      <TableRow 
                        key={product.sku}
                        className="transition-all duration-200 hover:bg-muted/20"
                      >
                        <TableCell>
                          <div className="w-12 h-12 rounded-md bg-muted/50 flex items-center justify-center overflow-hidden">
                            {firstImage ? (
                              <div className="text-xs text-muted-foreground text-center p-1 break-all">
                                {firstImage.substring(0, 10)}...
                              </div>
                            ) : (
                              <Package className="h-6 w-6 text-muted-foreground" />
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <p className="font-medium">{product.title}</p>
                            <p className="text-sm text-muted-foreground line-clamp-1">
                              {product.description}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{product.sku}</TableCell>
                        <TableCell>{product.category}</TableCell>
                        <TableCell className="text-right font-medium">
                          ${product.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <span className="font-medium">
                              ${product.recommended_price.toFixed(2)}
                            </span>
                            {Math.abs(priceDiff) > 0.5 && (
                              isPriceIncrease ? (
                                <TrendingUp className="h-3 w-3 text-green-600 dark:text-green-400" />
                              ) : (
                                <TrendingDown className="h-3 w-3 text-red-600 dark:text-red-400" />
                              )
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          {Number(product.stock_quantity)}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={product.status === 'active' ? 'default' : 'secondary'}
                            className="transition-all duration-200"
                          >
                            {product.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleReview(product.sku)}
                              disabled={isActionLoading}
                              title="Review Product"
                            >
                              {isActionLoading && actionLoading?.action === 'review' ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Eye className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleApprove(product.sku)}
                              disabled={isActionLoading}
                              title="Approve Product"
                            >
                              {isActionLoading && actionLoading?.action === 'approve' ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <CheckCircle className="h-4 w-4" />
                              )}
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => navigate({ to: '/products/edit/$sku', params: { sku: product.sku } })}
                              title="Edit Product"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setProductToDelete(product.sku);
                                setDeleteDialogOpen(true);
                              }}
                              title="Delete Product"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} className="h-24 text-center">
                      No products found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Delete confirmation dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Compliance footer with safety disclaimer */}
      <ComplianceFooter />
    </div>
  );
}
