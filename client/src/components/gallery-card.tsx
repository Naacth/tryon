import { Trash2, Share2, Eye, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { GalleryItem } from "@shared/schema";
import { format } from "date-fns";

interface GalleryCardProps {
  item: GalleryItem;
  onDelete: (id: string) => void;
  onView: (item: GalleryItem) => void;
}

export function GalleryCard({ item, onDelete, onView }: GalleryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      layout
    >
      <Card
        className="group overflow-visible border-card-border hover-elevate cursor-pointer"
        onClick={() => onView(item)}
        data-testid={`card-gallery-${item.id}`}
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-t-lg">
          <img
            src={item.resultImageUrl}
            alt={item.productName}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-2 p-3 opacity-0 transition-all duration-300 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0">
            <Button
              size="sm"
              variant="secondary"
              className="gap-1.5 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
              onClick={(e) => {
                e.stopPropagation();
                onView(item);
              }}
              data-testid={`button-view-gallery-${item.id}`}
            >
              <Eye className="h-4 w-4" />
              View
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
              onClick={(e) => {
                e.stopPropagation();
              }}
              data-testid={`button-share-gallery-${item.id}`}
            >
              <Share2 className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="bg-red-500/20 text-white backdrop-blur-sm hover:bg-red-500/40"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item.id);
              }}
              data-testid={`button-delete-gallery-${item.id}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="p-3">
          <h3 className="font-medium line-clamp-1" data-testid={`text-gallery-product-${item.id}`}>
            {item.productName}
          </h3>
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{format(new Date(item.savedAt), "MMM d, yyyy")}</span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
