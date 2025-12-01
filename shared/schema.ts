import { z } from "zod";

// Product categories for fashion items
export const productCategories = [
  "tops",
  "bottoms",
  "dresses",
  "outerwear",
  "accessories",
] as const;

export const productColors = [
  "black",
  "white",
  "red",
  "blue",
  "green",
  "yellow",
  "pink",
  "purple",
  "orange",
  "brown",
  "gray",
  "navy",
  "beige",
] as const;

export const productStyles = [
  "casual",
  "formal",
  "sporty",
  "elegant",
  "streetwear",
  "bohemian",
  "minimalist",
] as const;

export const productSizes = ["XS", "S", "M", "L", "XL", "XXL"] as const;

// Product schema
export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.enum(productCategories),
  color: z.enum(productColors),
  style: z.enum(productStyles),
  sizes: z.array(z.enum(productSizes)),
  imageUrl: z.string(),
  overlayImageUrl: z.string().optional(),
});

export const insertProductSchema = productSchema.omit({ id: true });

export type Product = z.infer<typeof productSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;

// Try-on result schema
export const tryOnResultSchema = z.object({
  id: z.string(),
  productId: z.string(),
  userImageUrl: z.string(),
  resultImageUrl: z.string(),
  createdAt: z.string(),
});

export const insertTryOnResultSchema = tryOnResultSchema.omit({ id: true, createdAt: true });

export type TryOnResult = z.infer<typeof tryOnResultSchema>;
export type InsertTryOnResult = z.infer<typeof insertTryOnResultSchema>;

// Gallery item schema (saved try-on results)
export const galleryItemSchema = z.object({
  id: z.string(),
  tryOnResultId: z.string(),
  productId: z.string(),
  productName: z.string(),
  resultImageUrl: z.string(),
  savedAt: z.string(),
});

export const insertGalleryItemSchema = galleryItemSchema.omit({ id: true, savedAt: true });

export type GalleryItem = z.infer<typeof galleryItemSchema>;
export type InsertGalleryItem = z.infer<typeof insertGalleryItemSchema>;

// Filter options for catalog
export const catalogFilterSchema = z.object({
  category: z.enum(productCategories).optional(),
  color: z.enum(productColors).optional(),
  style: z.enum(productStyles).optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  searchQuery: z.string().optional(),
});

export type CatalogFilter = z.infer<typeof catalogFilterSchema>;

// API request/response types
export const tryOnRequestSchema = z.object({
  productId: z.string(),
  userImageBase64: z.string(),
});

export type TryOnRequest = z.infer<typeof tryOnRequestSchema>;
