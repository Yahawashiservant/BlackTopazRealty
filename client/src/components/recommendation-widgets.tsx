import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  TrendingUp, 
  Target, 
  MapPin, 
  DollarSign, 
  BarChart3,
  Lightbulb,
  Star,
  ArrowRight,
  Loader2,
  RefreshCw
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { type Property } from "@shared/schema";

interface RecommendationForm {
  budget: string;
  riskTolerance: string;
  investmentGoals: string;
  location: string;
}

export function PropertyRecommendationWidget() {
  const [formData, setFormData] = useState<RecommendationForm>({
    budget: '',
    riskTolerance: '',
    investmentGoals: '',
    location: ''
  });

  const recommendationMutation = useMutation({
    mutationFn: async (data: RecommendationForm) => {
      const response = await apiRequest("POST", "/api/recommendations", data);
      return response.json();
    }
  });

  const handleGetRecommendations = () => {
    if (!formData.budget || !formData.riskTolerance || !formData.investmentGoals) {
      return;
    }
    recommendationMutation.mutate(formData);
  };

  return (
    <Card className="bg-charcoal border-slate-dark">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-topaz">
          <Target className="w-5 h-5" />
          Investment Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium mb-2 block">Investment Budget ($)</Label>
            <Input
              type="number"
              placeholder="5,000"
              value={formData.budget}
              onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
              className="bg-obsidian border-slate-dark"
            />
          </div>
          
          <div>
            <Label className="text-sm font-medium mb-2 block">Risk Tolerance</Label>
            <Select value={formData.riskTolerance} onValueChange={(value) => setFormData(prev => ({ ...prev, riskTolerance: value }))}>
              <SelectTrigger className="bg-obsidian border-slate-dark">
                <SelectValue placeholder="Select risk level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conservative">Conservative</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="aggressive">Aggressive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Investment Goals</Label>
          <Select value={formData.investmentGoals} onValueChange={(value) => setFormData(prev => ({ ...prev, investmentGoals: value }))}>
            <SelectTrigger className="bg-obsidian border-slate-dark">
              <SelectValue placeholder="Select your primary goal" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="passive-income">Passive Income</SelectItem>
              <SelectItem value="capital-appreciation">Capital Appreciation</SelectItem>
              <SelectItem value="diversification">Portfolio Diversification</SelectItem>
              <SelectItem value="wealth-building">Long-term Wealth Building</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label className="text-sm font-medium mb-2 block">Preferred Location (Optional)</Label>
          <Input
            placeholder="e.g., Miami, Texas, International"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
            className="bg-obsidian border-slate-dark"
          />
        </div>

        <Button 
          onClick={handleGetRecommendations}
          disabled={!formData.budget || !formData.riskTolerance || !formData.investmentGoals || recommendationMutation.isPending}
          className="w-full btn-topaz"
        >
          {recommendationMutation.isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Analyzing Markets...
            </>
          ) : (
            <>
              <Lightbulb className="w-4 h-4 mr-2" />
              Get AI Recommendations
            </>
          )}
        </Button>

        {recommendationMutation.data && (
          <div className="mt-6 p-4 bg-obsidian rounded-lg">
            <h4 className="font-semibold text-topaz mb-3">Your Personalized Recommendations:</h4>
            <div className="text-sm text-gray-300 whitespace-pre-wrap">
              {recommendationMutation.data.recommendations}
            </div>
            {recommendationMutation.data.sources && recommendationMutation.data.sources.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-dark">
                <p className="text-xs text-gray-400 mb-2">Sources:</p>
                <div className="flex flex-wrap gap-1">
                  {recommendationMutation.data.sources.slice(0, 3).map((source: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs border-topaz/30 text-topaz">
                      Source {index + 1}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface InsightsData {
  insights: string;
  sources: string[];
}

export function MarketInsightsWidget() {
  const { data: insights, isLoading, refetch } = useQuery<InsightsData>({
    queryKey: ["/api/market-insights"],
    refetchInterval: 30 * 60 * 1000, // Refetch every 30 minutes
    staleTime: 15 * 60 * 1000 // Consider stale after 15 minutes
  });

  return (
    <Card className="bg-charcoal border-slate-dark">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-topaz">
            <TrendingUp className="w-5 h-5" />
            Live Market Insights
          </CardTitle>
          <Button
            onClick={() => refetch()}
            disabled={isLoading}
            variant="outline"
            size="sm"
            className="border-topaz/30 text-topaz hover:bg-topaz/10"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="w-6 h-6 animate-spin text-topaz" />
            <span className="ml-2 text-gray-300">Loading market insights...</span>
          </div>
        ) : insights ? (
          <div className="space-y-4">
            <div className="text-sm text-gray-300 whitespace-pre-wrap">
              {insights.insights}
            </div>
            {insights.sources && insights.sources.length > 0 && (
              <div className="pt-3 border-t border-slate-dark">
                <p className="text-xs text-gray-400 mb-2">Real-time sources:</p>
                <div className="flex flex-wrap gap-1">
                  {insights.sources.slice(0, 4).map((source: string, index: number) => (
                    <Badge key={index} variant="outline" className="text-xs border-topaz/30 text-topaz">
                      Live Source {index + 1}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-4">
            Unable to load market insights. Please try again.
          </p>
        )}
      </CardContent>
    </Card>
  );
}

export function SmartPropertySuggestions() {
  const { data: properties = [] } = useQuery<Property[]>({
    queryKey: ["/api/properties"]
  });

  const tokenizedProperties = (properties as Property[]).filter((p: Property) => p.isTokenized);
  const highYieldProperties = tokenizedProperties
    .sort((a: Property, b: Property) => 8.4 - 8.2) // Mock sorting for display
    .slice(0, 3);

  return (
    <Card className="bg-charcoal border-slate-dark">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-topaz">
          <Star className="w-5 h-5" />
          Trending Properties
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {highYieldProperties.map((property: any) => (
            <div key={property.id} className="p-3 bg-obsidian rounded-lg border border-slate-dark">
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-medium text-white truncate">{property.title}</h4>
                <Badge className="bg-topaz/20 text-topaz border-topaz/30">
                  Hot
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <MapPin className="w-3 h-3" />
                {property.location}
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1">
                  <DollarSign className="w-3 h-3 text-topaz" />
                  <span>From ${property.tokenPrice}</span>
                </div>
                <div className="flex items-center gap-1">
                  <BarChart3 className="w-3 h-3 text-green-400" />
                  <span>8.4% yield</span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="text-xs text-gray-400">
                  {property.availableTokens?.toLocaleString()} tokens available
                </div>
                <Button size="sm" variant="outline" className="text-xs border-topaz/30 text-topaz hover:bg-topaz/10">
                  View Details
                  <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default function RecommendationWidgets() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="recommendations" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-slate-dark">
          <TabsTrigger value="recommendations" className="data-[state=active]:bg-topaz data-[state=active]:text-obsidian">
            AI Recommendations
          </TabsTrigger>
          <TabsTrigger value="insights" className="data-[state=active]:bg-topaz data-[state=active]:text-obsidian">
            Market Insights
          </TabsTrigger>
          <TabsTrigger value="trending" className="data-[state=active]:bg-topaz data-[state=active]:text-obsidian">
            Trending
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="recommendations" className="mt-6">
          <PropertyRecommendationWidget />
        </TabsContent>
        
        <TabsContent value="insights" className="mt-6">
          <MarketInsightsWidget />
        </TabsContent>
        
        <TabsContent value="trending" className="mt-6">
          <SmartPropertySuggestions />
        </TabsContent>
      </Tabs>
    </div>
  );
}