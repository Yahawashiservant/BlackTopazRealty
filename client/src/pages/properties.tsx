import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import PropertyCard from "@/components/property-card";
import PropertySearch from "@/components/property-search";
import CleaningBooking from "@/components/cleaning-booking";
import { type Property } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface SearchFilters {
  location: string;
  type: string;
  priceRange: string;
  bedrooms: string;
  bathrooms: string;
}

export default function PropertiesPage() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchFilters, setSearchFilters] = useState<SearchFilters | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  const { data: properties = [], isLoading, refetch } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const { data: searchResults = [], isLoading: isSearchLoading } = useQuery({
    queryKey: ["/api/properties/search", searchFilters],
    queryFn: async () => {
      if (!searchFilters) return [];
      
      const filters: any = {};
      
      if (searchFilters.location) {
        filters.location = searchFilters.location;
      }
      
      if (searchFilters.type && searchFilters.type !== "all") {
        filters.type = searchFilters.type;
      }
      
      if (searchFilters.priceRange && searchFilters.priceRange !== "any") {
        const [min, max] = searchFilters.priceRange.split("-").map(Number);
        filters.minPrice = min;
        if (max) filters.maxPrice = max;
      }
      
      if (searchFilters.bedrooms) {
        filters.bedrooms = parseInt(searchFilters.bedrooms);
      }
      
      if (searchFilters.bathrooms) {
        filters.bathrooms = parseInt(searchFilters.bathrooms);
      }

      const response = await apiRequest("POST", "/api/properties/search", filters);
      return response.json();
    },
    enabled: !!searchFilters,
  });

  const handleSearch = async (filters: SearchFilters) => {
    setIsSearching(true);
    setSearchFilters(filters);
    
    // Add a small delay to show loading state
    setTimeout(() => {
      setIsSearching(false);
    }, 500);
  };

  const handleCleaningClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const displayProperties = searchFilters ? searchResults : properties;
  const showLoading = isLoading || isSearchLoading || isSearching;

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Premium Property Collection</h1>
            <p className="text-xl text-gray-300">
              Discover luxury homes, commercial spaces, and investment opportunities
            </p>
          </div>

          {/* Search Component */}
          <PropertySearch onSearch={handleSearch} loading={isSearching} />
        </div>
      </section>

      {/* Properties Grid */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchFilters && (
            <div className="mb-8 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">Search Results</h2>
                <p className="text-gray-400">
                  {isSearchLoading ? "Searching..." : `${searchResults.length} properties found`}
                </p>
              </div>
              <Button
                variant="outline"
                className="btn-outline-topaz"
                onClick={() => {
                  setSearchFilters(null);
                  refetch();
                }}
              >
                Clear Search
              </Button>
            </div>
          )}

          {showLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-64 w-full bg-slate-dark" />
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-3/4 bg-slate-dark" />
                    <Skeleton className="h-4 w-1/2 bg-slate-dark" />
                    <Skeleton className="h-8 w-full bg-slate-dark" />
                  </div>
                </div>
              ))}
            </div>
          ) : displayProperties.length === 0 ? (
            <div className="text-center py-16">
              <h3 className="text-2xl font-semibold text-white mb-4">No Properties Found</h3>
              <p className="text-gray-400 mb-8">
                {searchFilters 
                  ? "Try adjusting your search criteria to find more properties."
                  : "No properties are currently available."}
              </p>
              {searchFilters && (
                <Button
                  className="btn-topaz"
                  onClick={() => {
                    setSearchFilters(null);
                    refetch();
                  }}
                >
                  View All Properties
                </Button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                {displayProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onCleaningClick={handleCleaningClick}
                  />
                ))}
              </div>

              {!searchFilters && properties.length > 6 && (
                <div className="text-center">
                  <Button variant="outline" className="btn-outline-topaz">
                    Load More Properties
                  </Button>
                </div>
              )}
            </>
          )}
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
