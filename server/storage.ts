import {
  type Product,
  type InsertProduct,
  type TryOnResult,
  type InsertTryOnResult,
  type GalleryItem,
  type InsertGalleryItem,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  createTryOnResult(result: InsertTryOnResult): Promise<TryOnResult>;
  getTryOnResult(id: string): Promise<TryOnResult | undefined>;
  
  getGalleryItems(): Promise<GalleryItem[]>;
  getGalleryItem(id: string): Promise<GalleryItem | undefined>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  deleteGalleryItem(id: string): Promise<boolean>;
}

const sampleProducts: Product[] = [
  {
    id: "prod-1",
    name: "Classic White Blouse",
    description: "Elegant white blouse perfect for office or casual wear. Made from premium cotton with a relaxed fit.",
    price: 79.99,
    category: "tops",
    color: "white",
    style: "elegant",
    sizes: ["XS", "S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=400&h=500&fit=crop",
  },
  {
    id: "prod-2",
    name: "Navy Blue Blazer",
    description: "Sophisticated navy blazer for a polished professional look. Tailored fit with modern styling.",
    price: 189.99,
    category: "outerwear",
    color: "navy",
    style: "formal",
    sizes: ["S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop",
  },
  {
    id: "prod-3",
    name: "Floral Summer Dress",
    description: "Beautiful floral print dress perfect for summer occasions. Light and flowy fabric.",
    price: 129.99,
    category: "dresses",
    color: "pink",
    style: "bohemian",
    sizes: ["XS", "S", "M", "L"],
    imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop",
  },
  {
    id: "prod-4",
    name: "Black Skinny Jeans",
    description: "Classic black skinny jeans with stretch comfort. A wardrobe essential for any occasion.",
    price: 89.99,
    category: "bottoms",
    color: "black",
    style: "casual",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=500&fit=crop",
  },
  {
    id: "prod-5",
    name: "Striped Casual Shirt",
    description: "Relaxed fit striped shirt for effortless casual style. Soft cotton blend fabric.",
    price: 69.99,
    category: "tops",
    color: "blue",
    style: "casual",
    sizes: ["S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop",
  },
  {
    id: "prod-6",
    name: "Elegant Evening Gown",
    description: "Stunning evening gown for special occasions. Flowing silhouette with delicate details.",
    price: 299.99,
    category: "dresses",
    color: "red",
    style: "elegant",
    sizes: ["XS", "S", "M", "L"],
    imageUrl: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&h=500&fit=crop",
  },
  {
    id: "prod-7",
    name: "Casual Hoodie",
    description: "Cozy hoodie perfect for relaxed days. Soft fleece interior for ultimate comfort.",
    price: 59.99,
    category: "tops",
    color: "gray",
    style: "streetwear",
    sizes: ["S", "M", "L", "XL", "XXL"],
    imageUrl: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
  },
  {
    id: "prod-8",
    name: "Leather Jacket",
    description: "Classic leather jacket for an edgy look. Timeless design with quality craftsmanship.",
    price: 249.99,
    category: "outerwear",
    color: "brown",
    style: "streetwear",
    sizes: ["S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
  },
  {
    id: "prod-9",
    name: "White Linen Pants",
    description: "Breezy linen pants perfect for summer. Relaxed fit with elegant drape.",
    price: 99.99,
    category: "bottoms",
    color: "white",
    style: "minimalist",
    sizes: ["XS", "S", "M", "L"],
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=500&fit=crop",
  },
  {
    id: "prod-10",
    name: "Sporty Tank Top",
    description: "Athletic tank top for workouts or casual wear. Moisture-wicking fabric keeps you cool.",
    price: 39.99,
    category: "tops",
    color: "purple",
    style: "sporty",
    sizes: ["XS", "S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=400&h=500&fit=crop",
  },
  {
    id: "prod-11",
    name: "Beige Trench Coat",
    description: "Timeless trench coat for transitional weather. Classic design with modern details.",
    price: 199.99,
    category: "outerwear",
    color: "beige",
    style: "elegant",
    sizes: ["S", "M", "L"],
    imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop",
  },
  {
    id: "prod-12",
    name: "Green Casual Dress",
    description: "Fresh green dress for everyday style. Comfortable fit with flattering silhouette.",
    price: 109.99,
    category: "dresses",
    color: "green",
    style: "casual",
    sizes: ["XS", "S", "M", "L", "XL"],
    imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop",
  },
];

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private tryOnResults: Map<string, TryOnResult>;
  private galleryItems: Map<string, GalleryItem>;

  constructor() {
    this.products = new Map();
    this.tryOnResults = new Map();
    this.galleryItems = new Map();

    sampleProducts.forEach((product) => {
      this.products.set(product.id, product);
    });
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const id = `prod-${randomUUID()}`;
    const product: Product = { ...insertProduct, id };
    this.products.set(id, product);
    return product;
  }

  async createTryOnResult(
    insertResult: InsertTryOnResult
  ): Promise<TryOnResult> {
    const id = `result-${randomUUID()}`;
    const result: TryOnResult = {
      ...insertResult,
      id,
      createdAt: new Date().toISOString(),
    };
    this.tryOnResults.set(id, result);
    return result;
  }

  async getTryOnResult(id: string): Promise<TryOnResult | undefined> {
    return this.tryOnResults.get(id);
  }

  async getGalleryItems(): Promise<GalleryItem[]> {
    return Array.from(this.galleryItems.values()).sort(
      (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
    );
  }

  async getGalleryItem(id: string): Promise<GalleryItem | undefined> {
    return this.galleryItems.get(id);
  }

  async createGalleryItem(
    insertItem: InsertGalleryItem
  ): Promise<GalleryItem> {
    const id = `gallery-${randomUUID()}`;
    const item: GalleryItem = {
      ...insertItem,
      id,
      savedAt: new Date().toISOString(),
    };
    this.galleryItems.set(id, item);
    return item;
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    return this.galleryItems.delete(id);
  }
}

export const storage = new MemStorage();
