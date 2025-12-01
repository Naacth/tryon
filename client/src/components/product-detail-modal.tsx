import { X, ShoppingBag, Heart, Share2, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Product } from "@shared/schema";
import { useState } from "react";

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onTryOn: (product: Product) => void;
}

export function ProductDetailModal({
  product,
  isOpen,
  onClose,
  onTryOn,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isLiked, setIsLiked] = useState(false);

  if (!product) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden">
        <DialogTitle className="sr-only">{product.name} Details</DialogTitle>
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[4/5] bg-muted">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <Button
              size="icon"
              variant="ghost"
              className="absolute right-3 top-3 bg-background/80 backdrop-blur-sm"
              onClick={onClose}
              data-testid="button-close-modal"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-col p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="secondary" className="mb-2 capitalize">
                  {product.category}
                </Badge>
                <h2 className="text-2xl font-bold" data-testid="text-modal-product-name">
                  {product.name}
                </h2>
              </div>
              <p className="text-3xl font-bold text-primary" data-testid="text-modal-product-price">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <p className="mt-4 text-muted-foreground" data-testid="text-modal-product-description">
              {product.description}
            </p>

            <div className="mt-6">
              <h4 className="mb-3 font-semibold">Color</h4>
              <div className="flex items-center gap-2">
                <div
                  className="h-8 w-8 rounded-full border-2 border-primary ring-2 ring-primary/20"
                  style={{ backgroundColor: product.color }}
                />
                <span className="capitalize text-muted-foreground">{product.color}</span>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 font-semibold">Size</h4>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedSize(size)}
                    className="min-w-[48px]"
                    data-testid={`button-size-${size}`}
                  >
                    {size}
                    {selectedSize === size && <Check className="ml-1 h-3 w-3" />}
                  </Button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h4 className="mb-3 font-semibold">Style</h4>
              <Badge variant="outline" className="capitalize">
                {product.style}
              </Badge>
            </div>

            <div className="mt-auto flex flex-col gap-3 pt-8">
              <Button
                size="lg"
                className="w-full gap-2"
                onClick={() => {
                  onTryOn(product);
                  onClose();
                }}
                data-testid="button-modal-tryon"
              >
                <ShoppingBag className="h-5 w-5" />
                Try This On
              </Button>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className={`flex-1 gap-2 ${isLiked ? "text-red-500 border-red-500/50" : ""}`}
                  onClick={() => setIsLiked(!isLiked)}
                  data-testid="button-modal-like"
                >
                  <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
                  {isLiked ? "Saved" : "Save"}
                </Button>
                <Button variant="outline" className="flex-1 gap-2" data-testid="button-modal-share">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
