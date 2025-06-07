import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPropertySchema, insertCleaningServiceSchema, insertInquirySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Property routes
  app.get("/api/properties", async (_req, res) => {
    try {
      const properties = await storage.getProperties();
      res.json(properties);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch properties" });
    }
  });

  app.get("/api/properties/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const property = await storage.getProperty(id);
      if (!property) {
        return res.status(404).json({ message: "Property not found" });
      }
      res.json(property);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch property" });
    }
  });

  app.post("/api/properties/search", async (req, res) => {
    try {
      const filters = req.body;
      const properties = await storage.searchProperties(filters);
      res.json(properties);
    } catch (error) {
      res.status(500).json({ message: "Failed to search properties" });
    }
  });

  app.post("/api/properties", async (req, res) => {
    try {
      const validatedData = insertPropertySchema.parse(req.body);
      const property = await storage.createProperty(validatedData);
      res.status(201).json(property);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid property data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create property" });
    }
  });

  // Cleaning service routes
  app.get("/api/cleaning-services", async (_req, res) => {
    try {
      const services = await storage.getCleaningServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cleaning services" });
    }
  });

  app.get("/api/cleaning-services/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const service = await storage.getCleaningService(id);
      if (!service) {
        return res.status(404).json({ message: "Cleaning service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cleaning service" });
    }
  });

  app.post("/api/cleaning-services", async (req, res) => {
    try {
      const validatedData = insertCleaningServiceSchema.parse(req.body);
      const service = await storage.createCleaningService(validatedData);
      res.status(201).json(service);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid cleaning service data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create cleaning service" });
    }
  });

  app.get("/api/properties/:propertyId/cleaning-services", async (req, res) => {
    try {
      const propertyId = parseInt(req.params.propertyId);
      const services = await storage.getCleaningServicesByProperty(propertyId);
      res.json(services);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch property cleaning services" });
    }
  });

  // Inquiry routes
  app.get("/api/inquiries", async (_req, res) => {
    try {
      const inquiries = await storage.getInquiries();
      res.json(inquiries);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch inquiries" });
    }
  });

  app.post("/api/inquiries", async (req, res) => {
    try {
      const validatedData = insertInquirySchema.parse(req.body);
      const inquiry = await storage.createInquiry(validatedData);
      res.status(201).json(inquiry);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid inquiry data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create inquiry" });
    }
  });

  // Tokenization routes
  app.get("/api/properties/:propertyId/tokens", async (req, res) => {
    try {
      const propertyId = parseInt(req.params.propertyId);
      const tokens = await storage.getPropertyTokens(propertyId);
      res.json(tokens);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch property tokens" });
    }
  });

  // Stats route for dashboard
  app.get("/api/stats", async (_req, res) => {
    try {
      const properties = await storage.getProperties();
      const tokenizedProperties = properties.filter(p => p.isTokenized);
      const totalValue = properties.reduce((sum, p) => sum + parseFloat(p.price), 0);
      const totalTokenizedValue = tokenizedProperties.reduce((sum, p) => sum + parseFloat(p.price), 0);
      
      const stats = {
        totalProperties: properties.length,
        tokenizedProperties: tokenizedProperties.length,
        totalValue: totalValue,
        totalTokenizedValue: totalTokenizedValue,
        averageReturn: 8.3, // Mock value
        totalTokenHolders: 1247, // Mock value
      };
      
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stats" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
