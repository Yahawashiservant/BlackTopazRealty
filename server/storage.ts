import {
  users,
  properties,
  cleaningServices,
  inquiries,
  propertyTokens,
  type User,
  type InsertUser,
  type Property,
  type InsertProperty,
  type CleaningService,
  type InsertCleaningService,
  type Inquiry,
  type InsertInquiry,
  type PropertyToken,
  type InsertPropertyToken,
} from "@shared/schema";

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Property methods
  getProperties(): Promise<Property[]>;
  getProperty(id: number): Promise<Property | undefined>;
  createProperty(property: InsertProperty): Promise<Property>;
  updateProperty(id: number, updates: Partial<Property>): Promise<Property | undefined>;
  searchProperties(filters: {
    location?: string;
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
  }): Promise<Property[]>;

  // Cleaning service methods
  getCleaningServices(): Promise<CleaningService[]>;
  getCleaningService(id: number): Promise<CleaningService | undefined>;
  createCleaningService(service: InsertCleaningService): Promise<CleaningService>;
  updateCleaningService(id: number, updates: Partial<CleaningService>): Promise<CleaningService | undefined>;
  getCleaningServicesByProperty(propertyId: number): Promise<CleaningService[]>;

  // Inquiry methods
  getInquiries(): Promise<Inquiry[]>;
  getInquiry(id: number): Promise<Inquiry | undefined>;
  createInquiry(inquiry: InsertInquiry): Promise<Inquiry>;
  updateInquiry(id: number, updates: Partial<Inquiry>): Promise<Inquiry | undefined>;

  // Token methods
  getPropertyTokens(propertyId: number): Promise<PropertyToken[]>;
  createPropertyToken(token: InsertPropertyToken): Promise<PropertyToken>;
  getUserTokens(userId: number): Promise<PropertyToken[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private properties: Map<number, Property>;
  private cleaningServices: Map<number, CleaningService>;
  private inquiries: Map<number, Inquiry>;
  private propertyTokens: Map<number, PropertyToken>;
  private currentUserId: number;
  private currentPropertyId: number;
  private currentCleaningServiceId: number;
  private currentInquiryId: number;
  private currentTokenId: number;

  constructor() {
    this.users = new Map();
    this.properties = new Map();
    this.cleaningServices = new Map();
    this.inquiries = new Map();
    this.propertyTokens = new Map();
    this.currentUserId = 1;
    this.currentPropertyId = 1;
    this.currentCleaningServiceId = 1;
    this.currentInquiryId = 1;
    this.currentTokenId = 1;

    this.seedData();
  }

  private seedData() {
    // Seed properties
    const sampleProperties: InsertProperty[] = [
      {
        title: "Modern Glass Estate",
        description: "Stunning contemporary home with floor-to-ceiling windows and panoramic city views",
        price: "4200000",
        location: "Beverly Hills, CA",
        type: "luxury",
        bedrooms: 4,
        bathrooms: 3,
        sqft: 3200,
        imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Pool", "Smart Home", "Wine Cellar", "Home Theater"],
        isTokenized: true,
        tokenPrice: "1000",
        totalTokens: 4200,
        availableTokens: 2100,
        yearBuilt: 2022,
        propertyTax: "42000",
        agentId: 1,
      },
      {
        title: "Corporate Tower",
        description: "Premium commercial building in downtown financial district",
        price: "12800000",
        location: "Downtown Los Angeles, CA",
        type: "commercial",
        sqft: 45000,
        imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Parking Garage", "Conference Facilities", "24/7 Security", "High-Speed Elevators"],
        isTokenized: false,
        yearBuilt: 2019,
        propertyTax: "128000",
        agentId: 1,
      },
      {
        title: "Family Estate",
        description: "Elegant family home with beautiful landscaping and mountain views",
        price: "2800000",
        location: "Malibu, CA",
        type: "residential",
        bedrooms: 5,
        bathrooms: 4,
        sqft: 4100,
        imageUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Ocean View", "Garden", "Guest House", "3-Car Garage"],
        isTokenized: false,
        yearBuilt: 2018,
        propertyTax: "28000",
        agentId: 1,
      },
      {
        title: "Urban Residences",
        description: "Modern apartment complex with luxury amenities and city views",
        price: "8500000",
        location: "Santa Monica, CA",
        type: "residential",
        sqft: 15000,
        imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Rooftop Pool", "Gym", "Concierge", "Underground Parking"],
        isTokenized: true,
        tokenPrice: "1000",
        totalTokens: 8500,
        availableTokens: 4250,
        yearBuilt: 2020,
        propertyTax: "85000",
        agentId: 1,
      },
      {
        title: "Skyline Penthouse",
        description: "Exclusive penthouse with 360-degree city views and luxury finishes",
        price: "15200000",
        location: "Manhattan, NY",
        type: "luxury",
        bedrooms: 3,
        bathrooms: 3,
        sqft: 2800,
        imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Private Elevator", "Terrace", "Butler's Pantry", "Master Suite"],
        isTokenized: false,
        yearBuilt: 2021,
        propertyTax: "152000",
        agentId: 1,
      },
      {
        title: "Designer Home",
        description: "Contemporary smart home with cutting-edge technology and sustainable features",
        price: "1900000",
        location: "Irvine, CA",
        type: "residential",
        bedrooms: 4,
        bathrooms: 3,
        sqft: 2900,
        imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        features: ["Solar Panels", "Smart Home", "Energy Efficient", "Modern Kitchen"],
        isTokenized: false,
        yearBuilt: 2023,
        propertyTax: "19000",
        agentId: 1,
      },
    ];

    sampleProperties.forEach(property => this.createProperty(property));
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { 
      ...insertUser, 
      id,
      firstName: insertUser.firstName ?? null,
      lastName: insertUser.lastName ?? null,
      phone: insertUser.phone ?? null,
      role: insertUser.role ?? 'client'
    };
    this.users.set(id, user);
    return user;
  }

  // Property methods
  async getProperties(): Promise<Property[]> {
    return Array.from(this.properties.values());
  }

  async getProperty(id: number): Promise<Property | undefined> {
    return this.properties.get(id);
  }

  async createProperty(insertProperty: InsertProperty): Promise<Property> {
    const id = this.currentPropertyId++;
    const property: Property = { 
      ...insertProperty, 
      id, 
      status: insertProperty.status ?? 'active',
      bedrooms: insertProperty.bedrooms ?? null,
      bathrooms: insertProperty.bathrooms ?? null,
      sqft: insertProperty.sqft ?? null,
      features: insertProperty.features ?? null,
      isTokenized: insertProperty.isTokenized ?? false,
      tokenPrice: insertProperty.tokenPrice ?? null,
      totalTokens: insertProperty.totalTokens ?? null,
      availableTokens: insertProperty.availableTokens ?? null,
      yearBuilt: insertProperty.yearBuilt ?? null,
      propertyTax: insertProperty.propertyTax ?? null,
      hoaFees: insertProperty.hoaFees ?? null,
      agentId: insertProperty.agentId ?? null,
      createdAt: new Date()
    };
    this.properties.set(id, property);
    return property;
  }

  async updateProperty(id: number, updates: Partial<Property>): Promise<Property | undefined> {
    const existing = this.properties.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.properties.set(id, updated);
    return updated;
  }

  async searchProperties(filters: {
    location?: string;
    type?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
  }): Promise<Property[]> {
    let results = Array.from(this.properties.values());

    if (filters.location) {
      results = results.filter(p => 
        p.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }

    if (filters.type && filters.type !== "all") {
      results = results.filter(p => p.type === filters.type);
    }

    if (filters.minPrice !== undefined) {
      results = results.filter(p => parseFloat(p.price) >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      results = results.filter(p => parseFloat(p.price) <= filters.maxPrice!);
    }

    if (filters.bedrooms !== undefined) {
      results = results.filter(p => p.bedrooms === filters.bedrooms);
    }

    if (filters.bathrooms !== undefined) {
      results = results.filter(p => p.bathrooms === filters.bathrooms);
    }

    return results;
  }

  // Cleaning service methods
  async getCleaningServices(): Promise<CleaningService[]> {
    return Array.from(this.cleaningServices.values());
  }

  async getCleaningService(id: number): Promise<CleaningService | undefined> {
    return this.cleaningServices.get(id);
  }

  async createCleaningService(insertService: InsertCleaningService): Promise<CleaningService> {
    const id = this.currentCleaningServiceId++;
    const service: CleaningService = { 
      ...insertService, 
      id, 
      status: insertService.status ?? 'pending',
      propertyId: insertService.propertyId ?? null,
      userId: insertService.userId ?? null,
      duration: insertService.duration ?? null,
      specialInstructions: insertService.specialInstructions ?? null,
      createdAt: new Date() 
    };
    this.cleaningServices.set(id, service);
    return service;
  }

  async updateCleaningService(id: number, updates: Partial<CleaningService>): Promise<CleaningService | undefined> {
    const existing = this.cleaningServices.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.cleaningServices.set(id, updated);
    return updated;
  }

  async getCleaningServicesByProperty(propertyId: number): Promise<CleaningService[]> {
    return Array.from(this.cleaningServices.values()).filter(
      service => service.propertyId === propertyId
    );
  }

  // Inquiry methods
  async getInquiries(): Promise<Inquiry[]> {
    return Array.from(this.inquiries.values());
  }

  async getInquiry(id: number): Promise<Inquiry | undefined> {
    return this.inquiries.get(id);
  }

  async createInquiry(insertInquiry: InsertInquiry): Promise<Inquiry> {
    const id = this.currentInquiryId++;
    const inquiry: Inquiry = { 
      ...insertInquiry, 
      id, 
      phone: insertInquiry.phone ?? null,
      propertyId: insertInquiry.propertyId ?? null,
      status: "new",
      createdAt: new Date() 
    };
    this.inquiries.set(id, inquiry);
    return inquiry;
  }

  async updateInquiry(id: number, updates: Partial<Inquiry>): Promise<Inquiry | undefined> {
    const existing = this.inquiries.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updates };
    this.inquiries.set(id, updated);
    return updated;
  }

  // Token methods
  async getPropertyTokens(propertyId: number): Promise<PropertyToken[]> {
    return Array.from(this.propertyTokens.values()).filter(
      token => token.propertyId === propertyId
    );
  }

  async createPropertyToken(insertToken: InsertPropertyToken): Promise<PropertyToken> {
    const id = this.currentTokenId++;
    const token: PropertyToken = { 
      id,
      propertyId: insertToken.propertyId ?? null,
      userId: insertToken.userId ?? null,
      tokenAmount: insertToken.tokenAmount,
      purchasePrice: insertToken.purchasePrice,
      purchaseDate: new Date() 
    };
    this.propertyTokens.set(id, token);
    return token;
  }

  async getUserTokens(userId: number): Promise<PropertyToken[]> {
    return Array.from(this.propertyTokens.values()).filter(
      token => token.userId === userId
    );
  }
}

export const storage = new MemStorage();
