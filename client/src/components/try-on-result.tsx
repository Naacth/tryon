import { Download, Heart, Share2, RefreshCw, Maximize2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Product } from "@shared/schema";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface TryOnResultProps {
  resultImage: string | null;
  product: Product | null;
  isProcessing: boolean;
  onSave: () => void;
  onTryAnother: () => void;
  isSaved?: boolean;
  isSaving?: boolean;
  error?: string | null;
}

export function TryOnResult({
  resultImage,
  product,
  isProcessing,
  onSave,
  onTryAnother,
  isSaved = false,
  isSaving = false,
  error = null,
}: TryOnResultProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  if (error) {
    return (
      <Card className="flex aspect-[3/4] items-center justify-center border-destructive/50 bg-destructive/5" data-testid="card-tryon-error">
        <div className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="rounded-full bg-destructive/10 p-4">
            <RefreshCw className="h-8 w-8 text-destructive" />
          </div>
          <h3 className="text-lg font-semibold">Something went wrong</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            {error}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={onTryAnother}
            className="mt-2 gap-1.5"
            data-testid="button-retry-tryon"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        </div>
      </Card>
    );
  }

  if (!product) {
    return (
      <Card className="flex aspect-[3/4] items-center justify-center border-card-border bg-muted/50">
        <div className="flex flex-col items-center gap-3 p-8 text-center">
          <div className="rounded-full bg-muted p-4">
            <RefreshCw className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold">No Product Selected</h3>
          <p className="text-sm text-muted-foreground">
            Select a clothing item from the catalog to see how it looks on you
          </p>
        </div>
      </Card>
    );
  }

  if (isProcessing) {
    return (
      <Card className="flex aspect-[3/4] items-center justify-center border-card-border bg-muted/50">
        <div className="flex flex-col items-center gap-4 p-8 text-center">
          <div className="relative">
            <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-8 w-8 animate-pulse rounded-full bg-primary/20" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold">AI Processing</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Creating your virtual try-on...
            </p>
          </div>
          <div className="h-2 w-48 overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 3, ease: "easeInOut" }}
            />
          </div>
        </div>
      </Card>
    );
  }

  if (!resultImage) {
    return (
      <Card className="flex aspect-[3/4] items-center justify-center border-card-border">
        <div className="flex flex-col items-center gap-3 p-8 text-center">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-32 w-32 rounded-lg object-cover"
          />
          <h3 className="text-lg font-semibold">{product.name}</h3>
          <p className="text-sm text-muted-foreground">
            Upload your photo to see this item on you
          </p>
        </div>
      </Card>
    );
  }

  return (
    <>
      <Card className="relative overflow-hidden border-card-border">
        <div className="relative aspect-[3/4]">
          <img
            src={resultImage}
            alt="Try-on result"
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pt-16">
            <div className="mb-3 flex items-center gap-3">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-12 w-12 rounded-lg border border-white/20 object-cover"
              />
              <div className="text-white">
                <h3 className="font-semibold" data-testid="text-result-product-name">{product.name}</h3>
                <p className="text-sm opacity-80">${product.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1 gap-1.5 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                onClick={onSave}
                disabled={isSaved || isSaving}
                data-testid="button-save-result"
              >
                <Heart className={`h-4 w-4 ${isSaved ? "fill-current text-red-400" : ""}`} />
                {isSaving ? "Saving..." : isSaved ? "Saved" : "Save"}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="flex-1 gap-1.5 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                data-testid="button-share-result"
              >
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                onClick={() => setIsZoomed(true)}
                data-testid="button-zoom-result"
              >
                <Maximize2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex gap-2 border-t border-card-border p-3">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 gap-1.5"
            onClick={onTryAnother}
            data-testid="button-try-another"
          >
            <RefreshCw className="h-4 w-4" />
            Try Another
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            data-testid="button-download-result"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      <Dialog open={isZoomed} onOpenChange={setIsZoomed}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <DialogTitle className="sr-only">Zoomed Try-On Result</DialogTitle>
          <img
            src={resultImage}
            alt="Try-on result zoomed"
            className="w-full h-auto"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
