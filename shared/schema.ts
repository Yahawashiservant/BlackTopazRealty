import { pgTable, text, serial, integer, boolean, decimal, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  role: text("role").notNull().default("user"), // user, agent, admin
});

export const properties = pgTable("properties", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 12, scale: 2 }).notNull(),
  location: text("location").notNull(),
  type: text("type").notNull(), // residential, commercial, luxury
  status: text("status").notNull().default("available"), // available, sold, pending
  bedrooms: integer("bedrooms"),
  bathrooms: integer("bathrooms"),
  sqft: integer("sqft"),
  imageUrl: text("image_url").notNull(),
  features: text("features").array(),
  isTokenized: boolean("is_tokenized").default(false),
  tokenPrice: decimal("token_price", { precision: 8, scale: 2 }),
  totalTokens: integer("total_tokens"),
  availableTokens: integer("available_tokens"),
  yearBuilt: integer("year_built"),
  propertyTax: decimal("property_tax", { precision: 10, scale: 2 }),
  hoaFees: decimal("hoa_fees", { precision: 8, scale: 2 }),
  agentId: integer("agent_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const cleaningServices = pgTable("cleaning_services", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id),
  userId: integer("user_id").references(() => users.id),
  serviceType: text("service_type").notNull(), // weekly, bi-weekly, monthly, move-in, move-out, deep-clean
  scheduledDate: timestamp("scheduled_date").notNull(),
  duration: integer("duration"), // in hours
  price: decimal("price", { precision: 8, scale: 2 }).notNull(),
  status: text("status").notNull().default("scheduled"), // scheduled, in-progress, completed, cancelled
  specialInstructions: text("special_instructions"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  interest: text("interest").notNull(), // buying, selling, development, tokenization, cleaning
  message: text("message").notNull(),
  propertyId: integer("property_id").references(() => properties.id),
  status: text("status").notNull().default("new"), // new, contacted, closed
  createdAt: timestamp("created_at").defaultNow(),
});

export const propertyTokens = pgTable("property_tokens", {
  id: serial("id").primaryKey(),
  propertyId: integer("property_id").references(() => properties.id),
  userId: integer("user_id").references(() => users.id),
  tokenAmount: integer("token_amount").notNull(),
  purchasePrice: decimal("purchase_price", { precision: 10, scale: 2 }).notNull(),
  purchaseDate: timestamp("purchase_date").defaultNow(),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
});

export const insertPropertySchema = createInsertSchema(properties).omit({
  id: true,
  createdAt: true,
});

export const insertCleaningServiceSchema = createInsertSchema(cleaningServices).omit({
  id: true,
  createdAt: true,
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  createdAt: true,
  status: true,
});

export const insertPropertyTokenSchema = createInsertSchema(propertyTokens).omit({
  id: true,
  purchaseDate: true,
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;

export type CleaningService = typeof cleaningServices.$inferSelect;
export type InsertCleaningService = z.infer<typeof insertCleaningServiceSchema>;

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  cleaningServices: many(cleaningServices),
  inquiries: many(inquiries),
  propertyTokens: many(propertyTokens),
}));

export const propertiesRelations = relations(properties, ({ many }) => ({
  cleaningServices: many(cleaningServices),
  inquiries: many(inquiries),
  propertyTokens: many(propertyTokens),
}));

export const cleaningServicesRelations = relations(cleaningServices, ({ one }) => ({
  property: one(properties, {
    fields: [cleaningServices.propertyId],
    references: [properties.id],
  }),
  user: one(users, {
    fields: [cleaningServices.userId],
    references: [users.id],
  }),
}));

export const inquiriesRelations = relations(inquiries, ({ one }) => ({
  property: one(properties, {
    fields: [inquiries.propertyId],
    references: [properties.id],
  }),
}));

export const propertyTokensRelations = relations(propertyTokens, ({ one }) => ({
  property: one(properties, {
    fields: [propertyTokens.propertyId],
    references: [properties.id],
  }),
  user: one(users, {
    fields: [propertyTokens.userId],
    references: [users.id],
  }),
}));

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

export type Property = typeof properties.$inferSelect;
export type InsertProperty = z.infer<typeof insertPropertySchema>;

export type CleaningService = typeof cleaningServices.$inferSelect;
export type InsertCleaningService = z.infer<typeof insertCleaningServiceSchema>;

export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;

export type PropertyToken = typeof propertyTokens.$inferSelect;
export type InsertPropertyToken = z.infer<typeof insertPropertyTokenSchema>;
