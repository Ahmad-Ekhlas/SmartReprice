import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Product, AuditLog, Settings, UserProfile } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Admin Check Query
export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();

  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// Product Queries
export function useGetAllProducts() {
  const { actor, isFetching } = useActor();

  return useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProduct(sku: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Product | null>({
    queryKey: ['product', sku],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getProduct(sku);
    },
    enabled: !!actor && !isFetching && !!sku,
  });
}

export function useAddProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (product: Product) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addProduct(product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sku, product }: { sku: string; product: Product }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateProduct(sku, product);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sku: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteProduct(sku);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// Audit Log Queries
export function useGetAllAuditLogs() {
  const { actor, isFetching } = useActor();

  return useQuery<AuditLog[]>({
    queryKey: ['auditLogs'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllAuditLogs();
    },
    enabled: !!actor && !isFetching,
  });
}

// Settings Queries
export function useGetSettings() {
  const { actor, isFetching } = useActor();

  return useQuery<Settings | null>({
    queryKey: ['settings'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (settings: Settings) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
    },
  });
}

// Product Image Queries
export function useGetProductImages(productId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['productImages', productId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getProductImages(productId);
    },
    enabled: !!actor && !isFetching && !!productId,
  });
}

export function useUploadProductImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, imageKey }: { productId: string; imageKey: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadProductImage(productId, imageKey);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['productImages', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useDeleteProductImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, imageKey }: { productId: string; imageKey: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteProductImage(productId, imageKey);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['productImages', variables.productId] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// Import Product from URL
export function useImportProductFromUrl() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (url: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.importProductFromUrl(url);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

// AI Listing Generator
export function useGenerateAiListing() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async ({
      productName,
      features,
      tone,
    }: {
      productName: string;
      features: string[];
      tone: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.generateAiListing(productName, features, tone);
    },
  });
}

// Review and Approve Product
export function useReviewProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sku: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.reviewProduct(sku);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['auditLogs'] });
    },
  });
}

export function useApproveProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sku: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.approveProduct(sku);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['auditLogs'] });
    },
  });
}

// Data Export Functions
export function useExportCsv() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.exportCsv();
    },
  });
}

export function useExportJson() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.exportJson();
    },
  });
}

export function useExportPdf() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.exportPdf();
    },
  });
}

// SmartReprice Report Query
export function useGetSmartRepriceReport() {
  const { actor, isFetching } = useActor();

  return useQuery<string>({
    queryKey: ['smartRepriceReport'],
    queryFn: async () => {
      if (!actor) return '';
      return actor.getSmartRepriceReport();
    },
    enabled: !!actor && !isFetching,
    staleTime: Infinity, // Report doesn't change, cache forever
  });
}

// Re-export useActor for direct backend access when needed
export { useActor };
