import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Search, Grid3X3, LayoutGrid, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ProductCard } from "@/components/product-card";
import { ProductDetailModal } from "@/components/product-detail-modal";
import { CatalogFilters } from "@/components/catalog-filters";
import type { Product, CatalogFilter } from "@shared/schema";

export default function Catalog() {
  const [, setLocation] = useLocation();
  const [filters, setFilters] = useState<CatalogFilter>({});
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [gridSize, setGridSize] = useState<"small" | "large">("large");

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = useMemo(() => {
    if (!products) return [];
    
    return products.filter((product) => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (
          !product.name.toLowerCase().includes(query) &&
          !product.description.toLowerCase().includes(query)
        ) {
          return false;
        }
      }
      if (filters.category && product.category !== filters.category) return false;
      if (filters.color && product.color !== filters.color) return false;
      if (filters.style && product.style !== filters.style) return false;
      if (filters.minPrice && product.price < filters.minPrice) return false;
      if (filters.maxPrice && product.price > filters.maxPrice) return false;
      return true;
    });
  }, [products, filters, searchQuery]);

  const handleTryOn = (product: Product) => {
    setLocation(`/try-on?productId=${product.id}`);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen pb-16">
      <section className="border-b border-border bg-gradient-to-b from-muted/50 to-background py-12">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="mb-4 text-3xl font-bold sm:text-4xl">
              Fashion Catalog
            </h1>
            <p className="mx-auto max-w-2xl text-muted-foreground">
              Explore our collection and find your perfect style. Click on any item
              to see how it looks on you.
            </p>
          </motion.div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <div className="relative max-w-md flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-products"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <CatalogFilters
            filters={filters}
            onFilterChange={setFilters}
            productCount={filteredProducts.length}
          />
          
          <div className="hidden items-center gap-2 lg:flex">
            <span className="text-sm text-muted-foreground">View:</span>
            <div className="flex rounded-lg border border-border">
              <Button
                variant={gridSize === "large" ? "secondary" : "ghost"}
                size="icon"
                className="rounded-r-none"
                onClick={() => setGridSize("large")}
                data-testid="button-grid-large"
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={gridSize === "small" ? "secondary" : "ghost"}
                size="icon"
                className="rounded-l-none"
                onClick={() => setGridSize("small")}
                data-testid="button-grid-small"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          <aside className="hidden w-64 shrink-0 lg:block">
            <CatalogFilters
              filters={filters}
              onFilterChange={setFilters}
              productCount={filteredProducts.length}
            />
          </aside>

          <main className="flex-1">
            {isLoading ? (
              <div className={`grid gap-6 ${
                gridSize === "large"
                  ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                  : "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
              }`}>
                {Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="space-y-3">
                    <Skeleton className="aspect-[4/5] w-full rounded-lg" />
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-6 w-1/4" />
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 rounded-full bg-muted p-6">
                  <Search className="h-10 w-10 text-muted-foreground" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">No products found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your filters or search query
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setFilters({});
                    setSearchQuery("");
                  }}
                  data-testid="button-reset-filters"
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                gridSize === "large"
                  ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                  : "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4"
              }`}>
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onTryOn={handleTryOn}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <ProductDetailModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTryOn={handleTryOn}
      />
    </div>
  );
}
