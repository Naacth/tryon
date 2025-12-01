import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useSearch, Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ImageUpload } from "@/components/image-upload";
import { TryOnResult } from "@/components/try-on-result";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Product, TryOnResult as TryOnResultType } from "@shared/schema";

export default function TryOn() {
  const [, setLocation] = useLocation();
  const searchParams = useSearch();
  const { toast } = useToast();
  
  const productIdFromUrl = new URLSearchParams(searchParams).get("productId");

  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [tryOnResult, setTryOnResult] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [tryOnError, setTryOnError] = useState<string | null>(null);

  const { data: products, isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  useEffect(() => {
    if (products && productIdFromUrl) {
      const product = products.find((p) => p.id === productIdFromUrl);
      if (product) {
        setSelectedProduct(product);
      }
    }
  }, [products, productIdFromUrl]);

  const tryOnMutation = useMutation({
    mutationFn: async ({
      productId,
      userImageBase64,
    }: {
      productId: string;
      userImageBase64: string;
    }) => {
      const response = await apiRequest("POST", "/api/try-on", {
        productId,
        userImageBase64,
      });
      return response as TryOnResultType;
    },
    onSuccess: (data) => {
      setTryOnResult(data.resultImageUrl);
      setTryOnError(null);
      setIsSaved(false);
      toast({
        title: "Try-on complete!",
        description: "Your virtual try-on is ready to view.",
      });
    },
    onError: (error: Error) => {
      setTryOnError(error.message || "Something went wrong. Please try again.");
      setTryOnResult(null);
      toast({
        title: "Try-on failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!selectedProduct || !tryOnResult) return;
      return apiRequest("POST", "/api/gallery", {
        tryOnResultId: `result-${Date.now()}`,
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        resultImageUrl: tryOnResult,
      });
    },
    onSuccess: () => {
      setIsSaved(true);
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({
        title: "Saved to gallery!",
        description: "You can view your saved looks in the gallery.",
      });
    },
    onError: () => {
      toast({
        title: "Failed to save",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleImageUpload = (base64: string) => {
    setUploadedImage(base64);
    setTryOnResult(null);
    setTryOnError(null);
    setIsSaved(false);

    if (selectedProduct) {
      tryOnMutation.mutate({
        productId: selectedProduct.id,
        userImageBase64: base64,
      });
    }
  };

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    setTryOnResult(null);
    setTryOnError(null);
    setIsSaved(false);

    if (uploadedImage) {
      tryOnMutation.mutate({
        productId: product.id,
        userImageBase64: uploadedImage,
      });
    }
  };

  const handleClearImage = () => {
    setUploadedImage(null);
    setTryOnResult(null);
    setIsSaved(false);
  };

  const handleTryAnother = () => {
    setSelectedProduct(null);
    setTryOnResult(null);
    setTryOnError(null);
    setIsSaved(false);
  };

  return (
    <div className="min-h-screen pb-16">
      <section className="border-b border-border bg-gradient-to-b from-primary/5 to-background py-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/catalog")}
              data-testid="button-back-catalog"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">Virtual Try-On</h1>
              <p className="text-muted-foreground">
                Upload your photo and see how clothes look on you
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  1
                </div>
                <h2 className="text-lg font-semibold">Upload Your Photo</h2>
              </div>
              <ImageUpload
                onImageUpload={handleImageUpload}
                uploadedImage={uploadedImage}
                onClear={handleClearImage}
                isProcessing={tryOnMutation.isPending}
              />
            </div>

            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    2
                  </div>
                  <h2 className="text-lg font-semibold">Select Clothing</h2>
                </div>
                <Link href="/catalog">
                  <Button variant="ghost" size="sm" className="gap-1" data-testid="button-view-all">
                    View All
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>

              {productsLoading ? (
                <div className="flex gap-3 overflow-hidden">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-32 w-24 shrink-0 rounded-lg" />
                  ))}
                </div>
              ) : (
                <ScrollArea className="w-full whitespace-nowrap">
                  <div className="flex gap-3 pb-4">
                    {products?.map((product) => (
                      <motion.button
                        key={product.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleProductSelect(product)}
                        className={`relative shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                          selectedProduct?.id === product.id
                            ? "border-primary ring-2 ring-primary/30"
                            : "border-border hover:border-primary/50"
                        }`}
                        data-testid={`button-select-product-${product.id}`}
                      >
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-32 w-24 object-cover"
                        />
                        {selectedProduct?.id === product.id && (
                          <div className="absolute inset-0 flex items-center justify-center bg-primary/20">
                            <div className="rounded-full bg-primary p-1">
                              <Check className="h-4 w-4 text-primary-foreground" />
                            </div>
                          </div>
                        )}
                      </motion.button>
                    ))}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              )}

              {selectedProduct && (
                <Card className="mt-4 border-card-border p-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={selectedProduct.imageUrl}
                      alt={selectedProduct.name}
                      className="h-16 w-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold" data-testid="text-selected-product">
                        {selectedProduct.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        ${selectedProduct.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-green-500/10 px-2 py-1 text-xs font-medium text-green-600 dark:text-green-400">
                      <Sparkles className="h-3 w-3" />
                      Selected
                    </div>
                  </div>
                </Card>
              )}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                3
              </div>
              <h2 className="text-lg font-semibold">Your Try-On Result</h2>
            </div>
            <TryOnResult
              resultImage={tryOnResult}
              product={selectedProduct}
              isProcessing={tryOnMutation.isPending}
              onSave={() => saveMutation.mutate()}
              onTryAnother={handleTryAnother}
              isSaved={isSaved}
              isSaving={saveMutation.isPending}
              error={tryOnError}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
