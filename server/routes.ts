import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { tryOnRequestSchema, insertGalleryItemSchema } from "@shared/schema";
import OpenAI from "openai";

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
function getOpenAIClient(): OpenAI | null {
  if (!process.env.OPENAI_API_KEY) {
    return null;
  }
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch product" });
    }
  });

  app.post("/api/try-on", async (req, res) => {
    try {
      const parsed = tryOnRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request data" });
      }

      const { productId, userImageBase64 } = parsed.data;

      const product = await storage.getProduct(productId);
      if (!product) {
        return res.status(404).json({ error: "Product not found" });
      }

      let resultImageUrl = userImageBase64;

      const openai = getOpenAIClient();
      if (openai) {
        try {
          const response = await openai.chat.completions.create({
            model: "gpt-5",
            messages: [
              {
                role: "system",
                content: `You are an AI fashion assistant that helps with virtual try-on experiences. 
                Analyze the provided user image and describe how the clothing item would look on them.
                The clothing item is: ${product.name} - ${product.description}
                Color: ${product.color}, Style: ${product.style}
                
                Provide a detailed, encouraging description of how this item would look on the person,
                considering their body type and the clothing's characteristics.
                Respond with JSON in this format:
                {
                  "fitDescription": "description of how the item fits",
                  "styleAdvice": "styling suggestions",
                  "confidence": 0.95
                }`
              },
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text: "Please analyze this photo and describe how the clothing item would look on me."
                  },
                  {
                    type: "image_url",
                    image_url: {
                      url: userImageBase64
                    }
                  }
                ]
              }
            ],
            response_format: { type: "json_object" },
            max_completion_tokens: 1024,
          });

          const analysisResult = JSON.parse(response.choices[0].message.content || "{}");
          console.log("AI Analysis:", analysisResult);
        } catch (aiError) {
          console.log("AI processing skipped or failed:", aiError);
        }
      }

      const tryOnResult = await storage.createTryOnResult({
        productId,
        userImageUrl: userImageBase64,
        resultImageUrl: resultImageUrl,
      });

      res.json(tryOnResult);
    } catch (error) {
      console.error("Try-on error:", error);
      res.status(500).json({ error: "Failed to process try-on" });
    }
  });

  app.get("/api/gallery", async (req, res) => {
    try {
      const items = await storage.getGalleryItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch gallery" });
    }
  });

  app.post("/api/gallery", async (req, res) => {
    try {
      const parsed = insertGalleryItemSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({ error: "Invalid request data" });
      }

      const item = await storage.createGalleryItem(parsed.data);
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to save to gallery" });
    }
  });

  app.delete("/api/gallery/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteGalleryItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Gallery item not found" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete gallery item" });
    }
  });

  return httpServer;
}
