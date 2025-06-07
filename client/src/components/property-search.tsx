import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Search } from "lucide-react";
import { PROPERTY_TYPES, PRICE_RANGES } from "@/lib/constants";

interface SearchFilters {
  location: string;
  type: string;
  priceRange: string;
  bedrooms: string;
  bathrooms: string;
}

interface PropertySearchProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

export default function PropertySearch({ onSearch, loading }: PropertySearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    location: "",
    type: "all",
    priceRange: "any",
    bedrooms: "any",
    bathrooms: "any",
  });

  const handleSearch = () => {
    onSearch(filters);
  };

  const handleFilterChange = (key: keyof SearchFilters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <Card className="bg-slate-dark border-gray-700 glass-effect">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {/* Location */}
          <div className="md:col-span-2">
            <Label className="text-gray-300 text-sm font-medium mb-2 block">
              Location
            </Label>
            <Input
              type="text"
              placeholder="City, State, or ZIP"
              className="bg-slate-medium text-white border-gray-600 focus:border-topaz focus:ring-topaz"
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
            />
          </div>

          {/* Property Type */}
          <div>
            <Label className="text-gray-300 text-sm font-medium mb-2 block">
              Property Type
            </Label>
            <Select value={filters.type} onValueChange={(value) => handleFilterChange("type", value)}>
              <SelectTrigger className="bg-slate-medium text-white border-gray-600 focus:border-topaz focus:ring-topaz">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-medium border-gray-600">
                {PROPERTY_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value} className="text-white hover:bg-slate-dark">
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div>
            <Label className="text-gray-300 text-sm font-medium mb-2 block">
              Price Range
            </Label>
            <Select value={filters.priceRange} onValueChange={(value) => handleFilterChange("priceRange", value)}>
              <SelectTrigger className="bg-slate-medium text-white border-gray-600 focus:border-topaz focus:ring-topaz">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-medium border-gray-600">
                {PRICE_RANGES.map((range) => (
                  <SelectItem key={range.value} value={range.value} className="text-white hover:bg-slate-dark">
                    {range.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Bedrooms */}
          <div>
            <Label className="text-gray-300 text-sm font-medium mb-2 block">
              Bedrooms
            </Label>
            <Select value={filters.bedrooms} onValueChange={(value) => handleFilterChange("bedrooms", value)}>
              <SelectTrigger className="bg-slate-medium text-white border-gray-600 focus:border-topaz focus:ring-topaz">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent className="bg-slate-medium border-gray-600">
                <SelectItem value="any" className="text-white hover:bg-slate-dark">Any</SelectItem>
                <SelectItem value="1" className="text-white hover:bg-slate-dark">1+</SelectItem>
                <SelectItem value="2" className="text-white hover:bg-slate-dark">2+</SelectItem>
                <SelectItem value="3" className="text-white hover:bg-slate-dark">3+</SelectItem>
                <SelectItem value="4" className="text-white hover:bg-slate-dark">4+</SelectItem>
                <SelectItem value="5" className="text-white hover:bg-slate-dark">5+</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <Button
              className="w-full btn-topaz"
              onClick={handleSearch}
              disabled={loading}
            >
              <Search className="w-4 h-4 mr-2" />
              {loading ? "Searching..." : "Search"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
