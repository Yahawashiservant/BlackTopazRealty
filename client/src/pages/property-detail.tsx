import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowLeft, 
  Heart, 
  Share, 
  Bed, 
  Bath, 
  Square, 
  Calendar,
  DollarSign,
  MapPin,
  Fan,
  Coins,
  TrendingUp,
  Check
} from "lucide-react";
import CleaningBooking from "@/components/cleaning-booking";
import { type Property } from "@shared/schema";
import { formatPrice, formatNumber } from "@/lib/constants";
import { useState } from "react";

export default function PropertyDetailPage() {
  const { id } = useParams();
  const [isFavorited, setIsFavorited] = useState(false);

  const { data: property, isLoading, error } = useQuery<Property>({
    queryKey: [`/api/properties/${id}`],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-16 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Skeleton className="h-8 w-32 mb-6 bg-slate-dark" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Skeleton className="h-96 w-full mb-6 bg-slate-dark" />
              <Skeleton className="h-8 w-3/4 mb-4 bg-slate-dark" />
              <Skeleton className="h-32 w-full bg-slate-dark" />
            </div>
            <div>
              <Skeleton className="h-64 w-full bg-slate-dark" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !property) {
    return (
      <div className="min-h-screen pt-16 bg-obsidian flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Property Not Found</h1>
          <p className="text-gray-400 mb-8">The property you're looking for doesn't exist.</p>
          <Link href="/properties">
            <Button className="btn-topaz">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Properties
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const propertyFeatures = property.features || [];

  return (
    <div className="min-h-screen pt-16 bg-obsidian">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/properties">
          <Button variant="ghost" className="text-white hover:text-topaz mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Properties
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Property Image */}
            <div className="relative mb-8 overflow-hidden rounded-xl">
              <img
                src={property.imageUrl}
                alt={property.title}
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 left-4">
                <Badge className="bg-topaz text-obsidian font-semibold">
                  {property.type === "luxury" ? "Featured" : 
                   property.type === "commercial" ? "Commercial" : "Residential"}
                </Badge>
              </div>
              <div className="absolute top-4 right-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-black/50 text-white hover:bg-topaz hover:text-obsidian"
                  onClick={() => setIsFavorited(!isFavorited)}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? "fill-current text-topaz" : ""}`} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="bg-black/50 text-white hover:bg-topaz hover:text-obsidian"
                >
                  <Share className="w-4 h-4" />
                </Button>
              </div>
              {property.isTokenized && (
                <div className="absolute bottom-4 right-4">
                  <Badge className="bg-green-500 text-white font-semibold">
                    Tokenized
                  </Badge>
                </div>
              )}
            </div>

            {/* Property Info */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-white mb-2">{property.title}</h1>
                  <div className="flex items-center text-gray-400">
                    <MapPin className="w-4 h-4 mr-1" />
                    {property.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-topaz">
                    {formatPrice(property.price)}
                  </div>
                  {property.isTokenized && property.tokenPrice && (
                    <div className="text-gray-400">
                      or {formatNumber(property.totalTokens!)} tokens at ${property.tokenPrice} each
                    </div>
                  )}
                </div>
              </div>

              {/* Property Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {property.bedrooms && (
                  <div className="flex items-center text-gray-300">
                    <Bed className="w-5 h-5 mr-2" />
                    <span>{property.bedrooms} Bedrooms</span>
                  </div>
                )}
                {property.bathrooms && (
                  <div className="flex items-center text-gray-300">
                    <Bath className="w-5 h-5 mr-2" />
                    <span>{property.bathrooms} Bathrooms</span>
                  </div>
                )}
                {property.sqft && (
                  <div className="flex items-center text-gray-300">
                    <Square className="w-5 h-5 mr-2" />
                    <span>{formatNumber(property.sqft)} sq ft</span>
                  </div>
                )}
                {property.yearBuilt && (
                  <div className="flex items-center text-gray-300">
                    <Calendar className="w-5 h-5 mr-2" />
                    <span>Built {property.yearBuilt}</span>
                  </div>
                )}
              </div>

              <Separator className="bg-gray-700 mb-6" />

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-white mb-4">Description</h2>
                <p className="text-gray-300 leading-relaxed">
                  {property.description}
                </p>
              </div>

              {/* Features */}
              {propertyFeatures.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-2xl font-semibold text-white mb-4">Features & Amenities</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {propertyFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center text-gray-300">
                        <Check className="w-4 h-4 mr-3 text-topaz" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Financial Details */}
              <div>
                <h2 className="text-2xl font-semibold text-white mb-4">Financial Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {property.propertyTax && (
                    <Card className="bg-slate-dark border-gray-700">
                      <CardContent className="p-4 text-center">
                        <DollarSign className="w-6 h-6 mx-auto mb-2 text-topaz" />
                        <div className="text-lg font-semibold text-white">
                          {formatPrice(property.propertyTax)}
                        </div>
                        <div className="text-sm text-gray-400">Annual Property Tax</div>
                      </CardContent>
                    </Card>
                  )}
                  {property.hoaFees && (
                    <Card className="bg-slate-dark border-gray-700">
                      <CardContent className="p-4 text-center">
                        <DollarSign className="w-6 h-6 mx-auto mb-2 text-topaz" />
                        <div className="text-lg font-semibold text-white">
                          {formatPrice(property.hoaFees)}
                        </div>
                        <div className="text-sm text-gray-400">Monthly HOA</div>
                      </CardContent>
                    </Card>
                  )}
                  {property.isTokenized && (
                    <Card className="bg-slate-dark border-gray-700">
                      <CardContent className="p-4 text-center">
                        <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-400" />
                        <div className="text-lg font-semibold text-white">8.3%</div>
                        <div className="text-sm text-gray-400">Expected Annual Return</div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="bg-slate-dark border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Contact Agent</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-obsidian font-bold text-lg">BT</span>
                  </div>
                  <h3 className="font-semibold text-white">Black Topaz Realty</h3>
                  <p className="text-gray-400">Luxury Property Specialist</p>
                </div>
                <div className="space-y-3">
                  <Button className="w-full btn-topaz">
                    Schedule Viewing
                  </Button>
                  <Button variant="outline" className="w-full btn-outline-topaz">
                    Get More Info
                  </Button>
                  <CleaningBooking 
                    property={property}
                    trigger={
                      <Button variant="outline" className="w-full bg-slate-medium text-white border-gray-600 hover:bg-topaz hover:text-obsidian">
                        <Fan className="w-4 h-4 mr-2" />
                        Schedule Cleaning
                      </Button>
                    }
                  />
                </div>
              </CardContent>
            </Card>

            {/* Tokenization Card */}
            {property.isTokenized && (
              <Card className="bg-slate-dark border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Coins className="w-5 h-5 mr-2 text-topaz" />
                    Tokenization Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-lg font-bold text-topaz">
                        ${property.tokenPrice}
                      </div>
                      <div className="text-sm text-gray-400">Price per Token</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-white">
                        {formatNumber(property.availableTokens!)}
                      </div>
                      <div className="text-sm text-gray-400">Available</div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">
                      {Math.round((property.availableTokens! / property.totalTokens!) * 100)}%
                    </div>
                    <div className="text-sm text-gray-400">Still Available</div>
                  </div>
                  <Button className="w-full btn-topaz">
                    Invest in Tokens
                  </Button>
                  <Link href="/tokenization">
                    <Button variant="outline" className="w-full btn-outline-topaz">
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card className="bg-slate-dark border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Property Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Property Type</span>
                  <span className="text-white capitalize">{property.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Status</span>
                  <span className="text-white capitalize">{property.status}</span>
                </div>
                {property.yearBuilt && (
                  <div className="flex justify-between">
                    <span className="text-gray-400">Year Built</span>
                    <span className="text-white">{property.yearBuilt}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-400">Property ID</span>
                  <span className="text-white">BT-{property.id.toString().padStart(4, '0')}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
