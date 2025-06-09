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

  // Property Recommendations endpoint
  app.post("/api/recommendations", async (req, res) => {
    try {
      const { budget, riskTolerance, investmentGoals, location } = req.body;
      
      const perplexityResponse = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "llama-3.1-sonar-small-128k-online",
          messages: [
            {
              role: "system",
              content: "You are a real estate investment advisor. Provide specific investment recommendations based on current market trends, focusing on tokenized real estate opportunities. Consider budget, risk tolerance, and investment goals. Return recommendations in JSON format with property types, locations, expected returns, and reasoning."
            },
            {
              role: "user",
              content: `Recommend tokenized real estate investments for: Budget: $${budget}, Risk tolerance: ${riskTolerance}, Goals: ${investmentGoals}, Preferred location: ${location || 'any'}. Provide 3-4 specific recommendations with current market data.`
            }
          ],
          max_tokens: 600,
          temperature: 0.2,
          top_p: 0.9,
          search_recency_filter: "week",
          stream: false
        })
      });

      if (!perplexityResponse.ok) {
        return res.status(500).json({ error: "Unable to generate recommendations" });
      }

      const data = await perplexityResponse.json();
      const recommendations = data.choices?.[0]?.message?.content || "";

      res.json({ recommendations, sources: data.citations || [] });
    } catch (error) {
      console.error('Recommendations error:', error);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  // Market Insights endpoint
  app.get("/api/market-insights", async (req, res) => {
    try {
      const perplexityResponse = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "llama-3.1-sonar-small-128k-online",
          messages: [
            {
              role: "system",
              content: "Provide current real estate tokenization market insights including trends, hot markets, regulatory updates, and investment opportunities. Focus on data from the past month."
            },
            {
              role: "user",
              content: "What are the latest trends in real estate tokenization markets? Include hot geographic markets, average returns, and emerging opportunities."
            }
          ],
          max_tokens: 500,
          temperature: 0.1,
          search_recency_filter: "week",
          stream: false
        })
      });

      if (!perplexityResponse.ok) {
        return res.status(500).json({ error: "Unable to fetch market insights" });
      }

      const data = await perplexityResponse.json();
      const insights = data.choices?.[0]?.message?.content || "";

      res.json({ insights, sources: data.citations || [] });
    } catch (error) {
      console.error('Market insights error:', error);
      res.status(500).json({ error: "Failed to fetch market insights" });
    }
  });

  // Tokenization Bot endpoint
  app.post("/api/tokenization-bot", async (req, res) => {
    try {
      const { question } = req.body;
      
      if (!question || typeof question !== 'string') {
        return res.status(400).json({ error: "Question is required" });
      }

      const perplexityResponse = await fetch('https://api.perplexity.ai/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: "llama-3.1-sonar-small-128k-online",
          messages: [
            {
              role: "system",
              content: "You are an expert real estate tokenization advisor for J&PJ Solutions Inc. Provide accurate, detailed, and professional answers about real estate tokenization, blockchain technology, investment strategies, market trends, regulatory considerations, and platform features. Focus on being educational while highlighting the benefits of tokenized real estate investment. Keep responses comprehensive but accessible to both beginners and experienced investors."
            },
            {
              role: "user",
              content: question
            }
          ],
          max_tokens: 800,
          temperature: 0.3,
          top_p: 0.9,
          search_domain_filter: ["perplexity.ai"],
          return_images: false,
          return_related_questions: false,
          search_recency_filter: "month",
          top_k: 0,
          stream: false,
          presence_penalty: 0,
          frequency_penalty: 0.1
        })
      });

      if (!perplexityResponse.ok) {
        console.error('Perplexity API error:', perplexityResponse.status, perplexityResponse.statusText);
        return res.status(500).json({ 
          error: "Unable to process your question at this time. Please try again later." 
        });
      }

      const perplexityData = await perplexityResponse.json();
      const answer = perplexityData.choices?.[0]?.message?.content || 
        "I apologize, but I couldn't generate a response to your question. Please try rephrasing it or contact our support team.";

      res.json({ 
        answer,
        sources: perplexityData.citations || []
      });
    } catch (error) {
      console.error('Tokenization bot error:', error);
      res.status(500).json({ 
        error: "An error occurred while processing your request. Please try again." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
