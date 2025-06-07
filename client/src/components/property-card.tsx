import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Bed, Bath, Square, Fan } from "lucide-react";
import { Link } from "wouter";
import { type Property } from "@shared/schema";
import { formatPrice } from "@/lib/constants";
import { useState } from "react";

interface PropertyCardProps {
  property: Property;
  onCleaningClick?: (property: Property) => void;
}

export default function PropertyCard({ property, onCleaningClick }: PropertyCardProps) {
  const [isFavorited, setIsFavorited] = useState(false);

  const getPropertyBadge = () => {
    if (property.type === "luxury") return { label: "Featured", color: "bg-topaz text-obsidian" };
    if (property.type === "commercial") return { label: "Commercial", color: "bg-blue-500 text-white" };
    if (property.status === "new") return { label: "New Listing", color: "bg-green-500 text-white" };
    return { label: "Popular", color: "bg-topaz text-obsidian" };
  };

  const badge = getPropertyBadge();

  return (
    <Card className="property-card bg-slate-dark border-gray-700 overflow-hidden group">
      <div className="relative overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="property-image w-full h-64 object-cover"
        />
        
        {/* Badge */}
        <div className="absolute top-4 left-4">
          <Badge className={`${badge.color} font-semibold`}>
            {badge.label}
          </Badge>
        </div>

        {/* Favorite Button */}
        <div className="absolute top-4 right-4">
          <Button
            variant="ghost"
            size="icon"
            className="bg-black/50 text-white hover:bg-topaz hover:text-obsidian transition-colors duration-300"
            onClick={() => setIsFavorited(!isFavorited)}
          >
            <Heart className={`w-4 h-4 ${isFavorited ? "fill-current" : ""}`} />
          </Button>
        </div>

        {/* Tokenization Badge */}
        {property.isTokenized && (
          <div className="absolute bottom-4 right-4">
            <Badge className="bg-green-500 text-white text-xs font-semibold">
              Tokenized
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2">{property.title}</h3>
        <p className="text-gray-400 mb-4">{property.location}</p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-topaz">
            {formatPrice(property.price)}
          </span>
          {property.isTokenized && property.tokenPrice && (
            <span className="text-sm text-gray-400">
              or {property.totalTokens?.toLocaleString()} tokens
            </span>
          )}
        </div>

        {/* Property Stats */}
        <div className="flex justify-between text-sm text-gray-300 mb-4">
          {property.bedrooms && (
            <span className="flex items-center">
              <Bed className="w-4 h-4 mr-1" />
              {property.bedrooms} Beds
            </span>
          )}
          {property.bathrooms && (
            <span className="flex items-center">
              <Bath className="w-4 h-4 mr-1" />
              {property.bathrooms} Baths
            </span>
          )}
          {property.sqft && (
            <span className="flex items-center">
              <Square className="w-4 h-4 mr-1" />
              {property.sqft.toLocaleString()} sq ft
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Link href={`/properties/${property.id}`} className="flex-1">
            <Button className="w-full btn-topaz">
              View Details
            </Button>
          </Link>
          <Button
            variant="outline"
            size="icon"
            className="bg-slate-medium text-white border-gray-600 hover:bg-topaz hover:text-obsidian hover:border-topaz transition-colors duration-300"
            onClick={() => onCleaningClick?.(property)}
          >
            <Fan className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
