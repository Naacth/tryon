import { useCallback, useState } from "react";
import { Upload, X, ImageIcon, Camera, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface ImageUploadProps {
  onImageUpload: (base64: string) => void;
  uploadedImage: string | null;
  onClear: () => void;
  isProcessing?: boolean;
}

export function ImageUpload({
  onImageUpload,
  uploadedImage,
  onClear,
  isProcessing = false,
}: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) {
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const base64 = e.target?.result as string;
        onImageUpload(base64);
      };
      reader.readAsDataURL(file);
    },
    [onImageUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  if (uploadedImage) {
    return (
      <Card className="relative overflow-hidden border-card-border">
        <div className="relative aspect-[3/4] w-full">
          <img
            src={uploadedImage}
            alt="Uploaded photo"
            className="h-full w-full object-cover"
          />
          {isProcessing && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-3">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                <p className="text-sm font-medium">Processing with AI...</p>
              </div>
            </div>
          )}
          {!isProcessing && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
              <div className="flex items-center gap-2 rounded-full bg-green-500/90 px-3 py-1.5 text-white backdrop-blur-sm">
                <CheckCircle className="h-4 w-4" />
                <span className="text-sm font-medium">Photo Ready</span>
              </div>
              <Button
                size="icon"
                variant="secondary"
                className="bg-background/80 backdrop-blur-sm"
                onClick={onClear}
                data-testid="button-clear-image"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </Card>
    );
  }

  return (
    <Card
      className={`relative border-2 border-dashed transition-colors ${
        isDragging
          ? "border-primary bg-primary/5"
          : "border-muted-foreground/25 hover:border-primary/50"
      }`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <label
        htmlFor="image-upload"
        className="flex cursor-pointer flex-col items-center justify-center p-12 text-center"
      >
        <motion.div
          animate={{ y: isDragging ? -8 : 0 }}
          className="mb-4 rounded-full bg-primary/10 p-4"
        >
          {isDragging ? (
            <Upload className="h-10 w-10 text-primary" />
          ) : (
            <Camera className="h-10 w-10 text-primary" />
          )}
        </motion.div>

        <h3 className="mb-2 text-lg font-semibold">
          {isDragging ? "Drop your photo here" : "Upload Your Photo"}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">
          Drag and drop or click to upload
        </p>

        <Button type="button" variant="outline" className="gap-2" data-testid="button-upload-photo">
          <ImageIcon className="h-4 w-4" />
          Choose Photo
        </Button>

        <p className="mt-4 text-xs text-muted-foreground">
          Recommended: Full body photo with good lighting
          <br />
          Supports: JPG, PNG up to 10MB
        </p>

        <input
          id="image-upload"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleInputChange}
          data-testid="input-image-upload"
        />
      </label>
    </Card>
  );
}
