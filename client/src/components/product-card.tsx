import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
  onTryOn: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export function ProductCard({ product, onTryOn, onViewDetails }: ProductCardProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card
        className="group overflow-visible border-card-border hover-elevate cursor-pointer"
        data-testid={`card-product-${product.id}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-lg bg-muted">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-muted" />
          )}
          <img
            src={product.imageUrl}
            alt={product.name}
            className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-2 p-4 opacity-0 transition-all duration-300 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
            <Button
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                onTryOn(product);
              }}
              className="gap-1.5"
              data-testid={`button-tryon-${product.id}`}
            >
              <ShoppingBag className="h-4 w-4" />
              Try On
            </Button>
            <Button
              size="icon"
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(product);
              }}
              data-testid={`button-view-${product.id}`}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          <Button
            size="icon"
            variant="ghost"
            className={`absolute right-2 top-2 bg-background/80 backdrop-blur-sm ${
              isLiked ? "text-red-500" : ""
            }`}
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            data-testid={`button-like-${product.id}`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
          </Button>

          <Badge
            variant="secondary"
            className="absolute left-2 top-2 capitalize"
          >
            {product.style}
          </Badge>
        </div>

        <div className="p-4" onClick={() => onViewDetails(product)}>
          <h3 className="font-medium text-lg line-clamp-1" data-testid={`text-product-name-${product.id}`}>
            {product.name}
          </h3>
          <div className="mt-1 flex items-center justify-between gap-2">
            <p className="text-xl font-bold" data-testid={`text-product-price-${product.id}`}>
              ${product.price.toFixed(2)}
            </p>
            <div className="flex items-center gap-1">
              <div
                className="h-4 w-4 rounded-full border border-border"
                style={{ backgroundColor: product.color }}
                title={product.color}
              />
              <span className="text-sm text-muted-foreground capitalize">
                {product.color}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
