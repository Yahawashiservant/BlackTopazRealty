import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Coins, 
  TrendingUp, 
  Shield, 
  Users, 
  DollarSign, 
  ArrowUpRight,
  PieChart,
  Zap,
  Globe,
  BarChart3,
  Lock,
  CheckCircle
} from "lucide-react";
import { Link } from "wouter";
import { type Property } from "@shared/schema";
import { formatPrice, formatNumber } from "@/lib/constants";

export default function TokenizationPage() {
  const { data: properties = [] } = useQuery<Property[]>({
    queryKey: ["/api/properties"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const tokenizedProperties = properties.filter(p => p.isTokenized);

  const benefits = [
    {
      icon: PieChart,
      title: "Fractional Ownership",
      description: "Invest in premium properties with smaller capital requirements through token-based ownership"
    },
    {
      icon: Zap,
      title: "Instant Liquidity",
      description: "Trade property tokens on our platform for instant liquidity without traditional sale processes"
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Blockchain technology ensures transparent ownership records and automated dividend distributions"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Access premium real estate markets worldwide without geographical restrictions"
    },
    {
      icon: BarChart3,
      title: "Portfolio Diversification",
      description: "Diversify your investment portfolio across multiple properties and markets"
    },
    {
      icon: Lock,
      title: "Smart Contracts",
      description: "Automated and secure transactions powered by smart contract technology"
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Property Selection",
      description: "Our experts identify and evaluate premium properties suitable for tokenization"
    },
    {
      step: 2,
      title: "Legal Structure",
      description: "Establish legal ownership structure and regulatory compliance framework"
    },
    {
      step: 3,
      title: "Token Creation",
      description: "Create blockchain tokens representing fractional ownership in the property"
    },
    {
      step: 4,
      title: "Market Launch",
      description: "Launch tokens on our platform for public investment and trading"
    },
    {
      step: 5,
      title: "Asset Management",
      description: "Professional property management and automated dividend distributions"
    },
    {
      step: 6,
      title: "Secondary Trading",
      description: "Trade tokens on secondary markets for liquidity and portfolio optimization"
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-obsidian">
      {/* Hero Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <Badge className="bg-topaz text-obsidian font-semibold px-4 py-2 text-sm">
              Revolutionary Technology
            </Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Real Estate
            <span className="text-topaz block">Tokenization</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Revolutionizing property investment through blockchain technology. 
            Own fractional shares of premium real estate with unprecedented liquidity and transparency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-topaz text-lg px-8 py-4">
              Start Investing
              <ArrowUpRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" className="btn-outline-topaz text-lg px-8 py-4">
              Download Whitepaper
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Dashboard */}
      {stats && (
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-white">Token Performance Dashboard</h2>
              <p className="text-xl text-gray-300">Real-time insights into our tokenization ecosystem</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="bg-slate-dark border-gray-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-topaz mb-2">
                    ${(stats.totalTokenizedValue / 1000000).toFixed(1)}M
                  </div>
                  <div className="text-gray-400">Total Tokenized Value</div>
                  <div className="flex items-center justify-center mt-2 text-green-400">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span className="text-sm">+12.5% this month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-dark border-gray-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">
                    {stats.tokenizedProperties}
                  </div>
                  <div className="text-gray-400">Active Properties</div>
                  <div className="flex items-center justify-center mt-2 text-blue-400">
                    <BarChart3 className="w-4 h-4 mr-1" />
                    <span className="text-sm">{stats.totalProperties} total</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-dark border-gray-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">
                    {formatNumber(stats.totalTokenHolders)}
                  </div>
                  <div className="text-gray-400">Token Holders</div>
                  <div className="flex items-center justify-center mt-2 text-topaz">
                    <Users className="w-4 h-4 mr-1" />
                    <span className="text-sm">Growing community</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-dark border-gray-700">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">
                    {stats.averageReturn}%
                  </div>
                  <div className="text-gray-400">Avg. Annual Return</div>
                  <div className="flex items-center justify-center mt-2 text-green-400">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span className="text-sm">Above market average</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Chart Placeholder */}
            <Card className="bg-slate-dark border-gray-700">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <BarChart3 className="w-5 h-5 mr-2 text-topaz" />
                  Portfolio Performance Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-topaz mb-1">94.2%</div>
                    <div className="text-gray-400 text-sm">Properties Occupied</div>
                    <Progress value={94.2} className="mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400 mb-1">$2.4M</div>
                    <div className="text-gray-400 text-sm">Monthly Revenue</div>
                    <Progress value={78} className="mt-2" />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400 mb-1">15.7%</div>
                    <div className="text-gray-400 text-sm">Token Appreciation</div>
                    <Progress value={85} className="mt-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">Why Choose Tokenization?</h2>
            <p className="text-xl text-gray-300">
              Unlock the future of real estate investment with revolutionary blockchain technology
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <Card key={index} className="bg-slate-dark border-gray-700 hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-r from-topaz to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6">
                      <IconComponent className="w-10 h-10 text-obsidian" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4 text-white">{benefit.title}</h3>
                    <p className="text-gray-300">{benefit.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">How Tokenization Works</h2>
            <p className="text-xl text-gray-300">
              A transparent, secure process from property selection to token trading
            </p>
          </div>

          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mr-8 flex-shrink-0">
                  <span className="text-obsidian font-bold text-xl">{step.step}</span>
                </div>
                <div className="flex-1">
                  <Card className="bg-slate-dark border-gray-700">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{step.title}</h3>
                      <p className="text-gray-300">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="w-8 h-8 flex items-center justify-center ml-8">
                    <ArrowUpRight className="w-6 h-6 text-topaz" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tokenized Properties */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">Available Token Investments</h2>
            <p className="text-xl text-gray-300">
              Explore current tokenized properties available for investment
            </p>
          </div>

          <Tabs defaultValue="available" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-dark mb-8">
              <TabsTrigger 
                value="available" 
                className="text-white data-[state=active]:bg-topaz data-[state=active]:text-obsidian"
              >
                Available Now
              </TabsTrigger>
              <TabsTrigger 
                value="coming-soon" 
                className="text-white data-[state=active]:bg-topaz data-[state=active]:text-obsidian"
              >
                Coming Soon
              </TabsTrigger>
            </TabsList>

            <TabsContent value="available">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tokenizedProperties.map((property) => (
                  <Card key={property.id} className="bg-slate-dark border-gray-700 overflow-hidden hover:scale-105 transition-transform duration-300">
                    <div className="relative">
                      <img
                        src={property.imageUrl}
                        alt={property.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-green-500 text-white">Available</Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-topaz text-obsidian">
                          {property.availableTokens && property.totalTokens && 
                            Math.round((property.availableTokens / property.totalTokens) * 100)
                          }% Available
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-semibold text-white mb-2">{property.title}</h3>
                      <p className="text-gray-400 mb-4">{property.location}</p>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Property Value</span>
                          <span className="text-white font-semibold">{formatPrice(property.price)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Token Price</span>
                          <span className="text-topaz font-semibold">${property.tokenPrice}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Available Tokens</span>
                          <span className="text-white">{formatNumber(property.availableTokens!)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Expected Yield</span>
                          <span className="text-green-400 font-semibold">8.3% APY</span>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-400">Funding Progress</span>
                          <span className="text-white">
                            {property.availableTokens && property.totalTokens && 
                              100 - Math.round((property.availableTokens / property.totalTokens) * 100)
                            }%
                          </span>
                        </div>
                        <Progress 
                          value={property.availableTokens && property.totalTokens ? 
                            100 - (property.availableTokens / property.totalTokens) * 100 : 0
                          } 
                          className="h-2" 
                        />
                      </div>

                      <div className="flex gap-2">
                        <Link href={`/properties/${property.id}`} className="flex-1">
                          <Button variant="outline" className="w-full btn-outline-topaz">
                            View Details
                          </Button>
                        </Link>
                        <Button className="flex-1 btn-topaz">
                          <Coins className="w-4 h-4 mr-2" />
                          Invest Now
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="coming-soon">
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-slate-medium rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coins className="w-8 h-8 text-topaz" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-4">New Properties Coming Soon</h3>
                <p className="text-gray-400 mb-8 max-w-md mx-auto">
                  We're constantly adding new premium properties to our tokenization pipeline. 
                  Join our newsletter to be notified of new investment opportunities.
                </p>
                <Button className="btn-topaz">
                  Get Notified
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Investment Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-white">Start Investing in 3 Simple Steps</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-topaz rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-obsidian font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Create Your Account</h3>
                    <p className="text-gray-400">Complete our simple registration process and verify your identity to get started.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-topaz rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-obsidian font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Choose Your Investment</h3>
                    <p className="text-gray-400">Browse our portfolio of tokenized properties and select investments that match your goals.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-topaz rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                    <span className="text-obsidian font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Purchase Tokens</h3>
                    <p className="text-gray-400">Buy property tokens securely and start earning passive income from real estate.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <Card className="bg-slate-dark border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Investment Benefits</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-300">Minimum investment from $1,000</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-300">Monthly dividend distributions</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-300">Instant liquidity through trading</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-300">Professional property management</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-300">Transparent blockchain records</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
                  <span className="text-gray-300">24/7 portfolio monitoring</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Revolutionize Your Investment Portfolio?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of investors who are already benefiting from tokenized real estate. 
            Start building your digital property portfolio today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-topaz text-lg px-8 py-4">
              <Coins className="mr-2 w-5 h-5" />
              Start Investing Now
            </Button>
            <Link href="/contact">
              <Button variant="outline" className="btn-outline-topaz text-lg px-8 py-4">
                Schedule Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
