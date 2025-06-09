import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Building, Home, Coins, Fan, Star, TrendingUp, Users, DollarSign } from "lucide-react";
import { Link } from "wouter";
import PropertyCard from "@/components/property-card";
import CleaningBooking from "@/components/cleaning-booking";
import RecommendationWidgets from "@/components/recommendation-widgets";
import { type Property } from "@shared/schema";
import { useState } from "react";

export default function HomePage() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const { data: properties = [], isLoading } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  interface PlatformStats {
    totalTokenizedValue: number;
    totalProperties: number;
    totalTokenHolders: number;
    averageReturn: number;
  }

  const { data: stats } = useQuery<PlatformStats>({
    queryKey: ["/api/stats"],
  });

  const defaultStats: PlatformStats = {
    totalTokenizedValue: 124000000,
    totalProperties: 156,
    totalTokenHolders: 8500,
    averageReturn: 8.4
  };

  const displayStats = stats || defaultStats;

  const featuredProperties = properties.slice(0, 3);

  const handleCleaningClick = (property: Property) => {
    setSelectedProperty(property);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
              Luxury Real Estate
              <span className="text-topaz block">Redefined</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up">
              Experience premium properties with full-service development, tokenization, 
              and white-glove cleaning services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
              <Link href="/tokenization">
                <Button className="btn-topaz text-lg px-8 py-4">
                  <Coins className="mr-2 w-5 h-5" />
                  Start Tokenized Investing
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/properties">
                <Button variant="outline" className="btn-outline-topaz text-lg px-8 py-4">
                  Explore Properties
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats && (
        <section className="py-16 bg-charcoal">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <Card className="bg-slate-dark border-gray-700 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-topaz mb-2">
                    ${(displayStats.totalTokenizedValue / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-gray-400">Total Tokenized Value</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-dark border-gray-700 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    {displayStats.totalProperties}
                  </div>
                  <div className="text-gray-400">Active Properties</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-dark border-gray-700 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {displayStats.totalTokenHolders.toLocaleString()}
                  </div>
                  <div className="text-gray-400">Token Holders</div>
                </CardContent>
              </Card>
              
              <Card className="bg-slate-dark border-gray-700 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {displayStats.averageReturn}%
                  </div>
                  <div className="text-gray-400">Avg. Annual Return</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      )}

      {/* Featured Properties */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Properties</h2>
            <p className="text-xl text-gray-300">
              Discover our premium collection of luxury real estate
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <Card key={i} className="bg-slate-dark border-gray-700 animate-pulse">
                  <div className="h-64 bg-slate-medium" />
                  <CardContent className="p-6">
                    <div className="h-6 bg-slate-medium rounded mb-2" />
                    <div className="h-4 bg-slate-medium rounded mb-4" />
                    <div className="h-8 bg-slate-medium rounded" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {featuredProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  onCleaningClick={handleCleaningClick}
                />
              ))}
            </div>
          )}

          <div className="text-center">
            <Link href="/properties">
              <Button variant="outline" className="btn-outline-topaz">
                View All Properties
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Full-Service Real Estate Solutions</h2>
            <p className="text-xl text-gray-300">
              From development to maintenance, we handle every aspect of your property journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="bg-slate-dark border-gray-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-obsidian" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Development</h3>
                <p className="text-gray-400">
                  End-to-end property development from concept to completion
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-dark border-gray-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mx-auto mb-4">
                  <Home className="w-8 h-8 text-obsidian" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Sales & Purchase</h3>
                <p className="text-gray-400">
                  Expert guidance through buying and selling premium properties
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-dark border-gray-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coins className="w-8 h-8 text-obsidian" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Tokenization</h3>
                <p className="text-gray-400">
                  Revolutionary blockchain-based property investment opportunities
                </p>
              </CardContent>
            </Card>

            <Card className="bg-slate-dark border-gray-700 text-center hover:scale-105 transition-transform duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mx-auto mb-4">
                  <Fan className="w-8 h-8 text-obsidian" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">Premium Cleaning</h3>
                <p className="text-gray-400">
                  White-glove cleaning services for luxury properties
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button className="btn-topaz">
                Learn More About Our Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI-Powered Recommendations Section */}
      <section className="py-20 bg-slate-darker">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">AI-Powered Investment Tools</h2>
            <p className="text-xl text-gray-300">
              Get personalized recommendations and real-time market insights powered by advanced AI
            </p>
          </div>
          <RecommendationWidgets />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Whether you're buying, selling, or investing in real estate, our team is here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="btn-topaz text-lg px-8 py-4">
                Get in Touch
              </Button>
            </Link>
            <CleaningBooking
              trigger={
                <Button variant="outline" className="btn-outline-topaz text-lg px-8 py-4">
                  <Fan className="mr-2 w-5 h-5" />
                  Schedule Cleaning
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* Cleaning Booking Dialog */}
      {selectedProperty && (
        <CleaningBooking
          property={selectedProperty}
          trigger={<div style={{ display: 'none' }} />}
        />
      )}
    </div>
  );
}
