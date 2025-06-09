import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecommendationWidgets from "@/components/recommendation-widgets";
import { 
  Coins, 
  TrendingUp, 
  Shield, 
  Users, 
  BarChart3, 
  CheckCircle, 
  ArrowRight,
  DollarSign,
  PieChart,
  Lock,
  Globe,
  Clock,
  Zap,
  Target,
  Award,
  Building,
  Calculator,
  BookOpen,
  FileText,
  Lightbulb,
  Smartphone,
  Star,
  Eye,
  Download
} from "lucide-react";

export default function EnhancedTokenizationPage() {
  const [selectedTab, setSelectedTab] = useState("overview");
  const [selectedProperty, setSelectedProperty] = useState<number | null>(null);

  const features = [
    {
      icon: Coins,
      title: "Fractional Ownership",
      description: "Own premium real estate with as little as $50",
      detail: "Revolutionary approach that democratizes access to high-value properties through blockchain-based fractional ownership",
      stats: "10,000x lower entry barrier"
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Immutable ownership records secured by blockchain technology",
      detail: "Every transaction is cryptographically secured and permanently recorded on the blockchain, ensuring complete transparency and tamper-proof ownership",
      stats: "100% transparent records"
    },
    {
      icon: Clock,
      title: "24/7 Liquidity",
      description: "Trade your property tokens on secondary markets anytime",
      detail: "Unlike traditional real estate, tokenized properties can be bought and sold instantly, providing unprecedented liquidity in real estate investing",
      stats: "Instant vs 90-day settlement"
    },
    {
      icon: Users,
      title: "Global Community",
      description: "Join a worldwide community of sophisticated investors",
      detail: "Connect with like-minded investors, share insights, and participate in exclusive investment opportunities together",
      stats: "8,500+ active investors"
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Live tracking of property performance and dividends",
      detail: "Advanced dashboard with real-time property metrics, rental income tracking, and comprehensive performance analytics",
      stats: "Live data updates"
    },
    {
      icon: Zap,
      title: "Automated Income",
      description: "Earn rental income proportional to your token holdings",
      detail: "Smart contracts automatically distribute rental income to token holders monthly, ensuring passive income without management overhead",
      stats: "8.4% average annual yield"
    }
  ];

  const tokenizedProperties = [
    {
      id: 1,
      title: "Beverly Hills Luxury Estate",
      location: "Beverly Hills, CA",
      totalValue: 12500000,
      tokenPrice: 250,
      totalTokens: 50000,
      soldTokens: 42750,
      annualYield: 8.2,
      monthlyIncome: 85000,
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop",
      status: "Active",
      type: "Luxury Residential",
      yearBuilt: 2019,
      sqft: 8500,
      features: ["Pool", "Wine Cellar", "Home Theater", "Gym"],
      occupancy: 100,
      capRate: 6.8,
      appreciation: 12.5
    },
    {
      id: 2,
      title: "Manhattan Financial District Tower",
      location: "New York, NY",
      totalValue: 25000000,
      tokenPrice: 500,
      totalTokens: 50000,
      soldTokens: 45000,
      annualYield: 7.8,
      monthlyIncome: 162500,
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&h=400&fit=crop",
      status: "Active",
      type: "Commercial Office",
      yearBuilt: 2020,
      sqft: 45000,
      features: ["Smart Building", "Rooftop Terrace", "Concierge", "Parking"],
      occupancy: 95,
      capRate: 7.8,
      appreciation: 8.9
    },
    {
      id: 3,
      title: "Miami Beach Oceanfront Resort",
      location: "Miami Beach, FL",
      totalValue: 18000000,
      tokenPrice: 300,
      totalTokens: 60000,
      soldTokens: 60000,
      annualYield: 9.5,
      monthlyIncome: 142500,
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=400&fit=crop",
      status: "Sold Out",
      type: "Hospitality",
      yearBuilt: 2021,
      sqft: 25000,
      features: ["Beach Access", "Spa", "Restaurant", "Marina"],
      occupancy: 88,
      capRate: 9.5,
      appreciation: 15.2
    },
    {
      id: 4,
      title: "Austin Tech Campus",
      location: "Austin, TX",
      totalValue: 15000000,
      tokenPrice: 200,
      totalTokens: 75000,
      soldTokens: 22500,
      annualYield: 8.8,
      monthlyIncome: 110000,
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop",
      status: "Pre-Launch",
      type: "Commercial Office",
      yearBuilt: 2022,
      sqft: 120000,
      features: ["Solar Panels", "EV Charging", "Fitness Center", "Cafeteria"],
      occupancy: 92,
      capRate: 8.8,
      appreciation: 18.7
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: "Property Acquisition",
      description: "Expert selection and due diligence of premium properties",
      details: [
        "Comprehensive market analysis and property evaluation",
        "Legal due diligence and title verification", 
        "Professional property appraisal and inspection",
        "Financial modeling and yield projections"
      ],
      timeline: "2-4 weeks"
    },
    {
      step: 2,
      title: "Legal Structure & Compliance",
      description: "Establish regulatory-compliant ownership framework",
      details: [
        "SEC compliance and regulatory approval",
        "SPV (Special Purpose Vehicle) entity creation",
        "Legal documentation and investor agreements",
        "Regulatory filing and disclosure preparation"
      ],
      timeline: "3-6 weeks"
    },
    {
      step: 3,
      title: "Token Creation & Smart Contracts",
      description: "Blockchain token development and deployment",
      details: [
        "Smart contract development and security auditing",
        "Token economics design and pricing strategy",
        "Blockchain deployment and testing",
        "Integration with trading infrastructure"
      ],
      timeline: "2-3 weeks"
    },
    {
      step: 4,
      title: "Market Launch & Distribution",
      description: "Public offering and investor onboarding",
      details: [
        "Marketing campaign and investor education",
        "KYC/AML compliance and investor verification",
        "Initial token offering (ITO) launch",
        "Secondary market trading activation"
      ],
      timeline: "1-2 weeks"
    },
    {
      step: 5,
      title: "Asset Management & Operations",
      description: "Professional property management and maintenance",
      details: [
        "Property management and tenant relations",
        "Maintenance and capital improvements",
        "Financial reporting and accounting",
        "Insurance and risk management"
      ],
      timeline: "Ongoing"
    },
    {
      step: 6,
      title: "Yield Distribution & Trading",
      description: "Income distribution and liquidity provision",
      details: [
        "Monthly dividend calculations and distributions",
        "Performance reporting and analytics",
        "Secondary market liquidity provision",
        "Exit strategy planning and execution"
      ],
      timeline: "Monthly"
    }
  ];

  const benefits = [
    {
      title: "Democratized Access",
      description: "Invest in billion-dollar properties with fractional ownership starting at $50",
      icon: DollarSign,
      impact: "10,000x lower entry barrier vs traditional real estate"
    },
    {
      title: "Global Diversification", 
      description: "Build a worldwide real estate portfolio across markets and property types",
      icon: Globe,
      impact: "Access to 50+ markets globally"
    },
    {
      title: "Instant Liquidity",
      description: "Trade property tokens 24/7 unlike traditional real estate's months-long process",
      icon: Clock,
      impact: "Exit investments in seconds, not months"
    },
    {
      title: "Passive Income",
      description: "Earn monthly rental income without property management responsibilities",
      icon: Zap,
      impact: "Average 8.4% annual yield with monthly distributions"
    },
    {
      title: "Transparency",
      description: "Blockchain-verified ownership with real-time property performance data",
      icon: Shield,
      impact: "100% transparent, immutable records"
    },
    {
      title: "Professional Management",
      description: "Expert property management and institutional-grade asset optimization",
      icon: Award,
      impact: "Professional management with 96% average occupancy"
    }
  ];

  const useCases = [
    {
      persona: "Young Professional",
      scenario: "Building wealth with limited capital",
      investment: "$500/month",
      portfolio: "Diversified across 10 properties",
      outcome: "9.2% average annual return",
      icon: Target
    },
    {
      persona: "Retirement Planning",
      scenario: "Seeking passive income generation", 
      investment: "$50,000 initial",
      portfolio: "Income-focused commercial properties",
      outcome: "$350/month passive income",
      icon: PieChart
    },
    {
      persona: "International Investor",
      scenario: "US real estate exposure",
      investment: "$25,000",
      portfolio: "Premium US residential markets",
      outcome: "Geographic diversification achieved",
      icon: Globe
    },
    {
      persona: "Tech Enthusiast",
      scenario: "Blockchain-native investment",
      investment: "$2,000",
      portfolio: "High-growth markets",
      outcome: "15% first-year returns",
      icon: Smartphone
    }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-charcoal via-obsidian to-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(251,191,36,0.1),transparent)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 bg-topaz/20 text-topaz px-6 py-3 rounded-full text-sm font-medium mb-8 animate-pulse">
              <Coins className="w-5 h-5" />
              Revolutionary Investment Platform
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold mb-8">
              Property <span className="text-topaz bg-gradient-to-r from-topaz to-yellow-400 bg-clip-text text-transparent">Tokenization</span>
            </h1>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
              Experience the future of real estate investment through blockchain-powered 
              fractional ownership. Invest in premium properties with unprecedented accessibility, 
              transparency, and liquidity starting from just $50.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Button className="btn-topaz px-10 py-4 text-lg font-semibold">
                Start Investing Today
                <ArrowRight className="w-6 h-6 ml-2" />
              </Button>
              <Button variant="outline" className="btn-outline-topaz px-10 py-4 text-lg">
                <BookOpen className="w-5 h-5 mr-2" />
                Learn More
              </Button>
            </div>
          </div>

          {/* Key Stats */}
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            <div className="text-center p-6 bg-charcoal/50 rounded-xl border border-slate-dark backdrop-blur-sm">
              <div className="text-4xl font-bold text-topaz mb-2">$124M+</div>
              <div className="text-gray-300">Total Value Tokenized</div>
            </div>
            <div className="text-center p-6 bg-charcoal/50 rounded-xl border border-slate-dark backdrop-blur-sm">
              <div className="text-4xl font-bold text-topaz mb-2">8,500+</div>
              <div className="text-gray-300">Active Investors</div>
            </div>
            <div className="text-center p-6 bg-charcoal/50 rounded-xl border border-slate-dark backdrop-blur-sm">
              <div className="text-4xl font-bold text-topaz mb-2">45</div>
              <div className="text-gray-300">Properties Tokenized</div>
            </div>
            <div className="text-center p-6 bg-charcoal/50 rounded-xl border border-slate-dark backdrop-blur-sm">
              <div className="text-4xl font-bold text-topaz mb-2">8.4%</div>
              <div className="text-gray-300">Average Annual Yield</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Why Choose Tokenized Real Estate?</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tokenization revolutionizes real estate investing by combining the stability of property 
              ownership with the flexibility and accessibility of digital assets.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-charcoal border-slate-dark hover:border-topaz/50 transition-all duration-300 group">
                <CardHeader>
                  <div className="w-12 h-12 bg-topaz/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-topaz/30 transition-colors">
                    <feature.icon className="w-6 h-6 text-topaz" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{feature.description}</p>
                  <p className="text-sm text-gray-400 mb-4">{feature.detail}</p>
                  <Badge variant="secondary" className="bg-topaz/20 text-topaz">
                    {feature.stats}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Tokenized Properties Showcase */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Featured Tokenized Properties</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our curated portfolio of premium properties available for fractional ownership.
              Each property is professionally managed and offers transparent returns.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {tokenizedProperties.map((property) => (
              <Card key={property.id} className="bg-obsidian border-slate-dark overflow-hidden hover:border-topaz/50 transition-all duration-300">
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={property.image} 
                    alt={property.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <Badge 
                    className={`absolute top-4 left-4 ${
                      property.status === 'Sold Out' ? 'bg-red-500' :
                      property.status === 'Pre-Launch' ? 'bg-blue-500' : 'bg-green-500'
                    }`}
                  >
                    {property.status}
                  </Badge>
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-topaz font-semibold">{property.annualYield}% Yield</span>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold mb-2">{property.title}</h3>
                    <p className="text-gray-400 flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      {property.location} • {property.type}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-sm text-gray-400">Total Value</div>
                      <div className="text-lg font-semibold">${(property.totalValue / 1000000).toFixed(1)}M</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Token Price</div>
                      <div className="text-lg font-semibold">${property.tokenPrice}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Monthly Income</div>
                      <div className="text-lg font-semibold">${(property.monthlyIncome / 1000).toFixed(0)}K</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-400">Occupancy</div>
                      <div className="text-lg font-semibold">{property.occupancy}%</div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-400">Tokens Sold</span>
                      <span>{Math.round((property.soldTokens / property.totalTokens) * 100)}%</span>
                    </div>
                    <Progress value={(property.soldTokens / property.totalTokens) * 100} className="h-2" />
                  </div>

                  <div className="flex gap-2 mb-4">
                    {property.features.slice(0, 3).map((feature, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 btn-topaz" disabled={property.status === 'Sold Out'}>
                      {property.status === 'Sold Out' ? 'Sold Out' : 
                       property.status === 'Pre-Launch' ? 'Join Waitlist' : 'Invest Now'}
                    </Button>
                    <Button variant="outline" size="sm" className="px-3">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">How Tokenization Works</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our comprehensive process ensures regulatory compliance, security, and transparency 
              from property selection to token trading.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="bg-charcoal border-slate-dark">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-topaz rounded-full flex items-center justify-center text-obsidian font-bold">
                      {step.step}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {step.timeline}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-400">
                        <CheckCircle className="w-4 h-4 text-topaz mt-0.5 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Investment Benefits</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tokenized real estate offers unique advantages that traditional property investment cannot match.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="bg-obsidian border-slate-dark text-center hover:border-topaz/50 transition-all duration-300">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-topaz/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <benefit.icon className="w-8 h-8 text-topaz" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-gray-300 mb-4">{benefit.description}</p>
                  <Badge className="bg-topaz/20 text-topaz">
                    {benefit.impact}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Real Investor Stories</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how different investors are building wealth through tokenized real estate.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {useCases.map((useCase, index) => (
              <Card key={index} className="bg-charcoal border-slate-dark">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-topaz/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <useCase.icon className="w-6 h-6 text-topaz" />
                  </div>
                  <CardTitle className="text-lg">{useCase.persona}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-300 text-sm mb-4">{useCase.scenario}</p>
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Investment:</span>
                      <span className="text-topaz font-semibold">{useCase.investment}</span>
                    </div>
                    <div className="text-xs text-gray-400">
                      {useCase.portfolio}
                    </div>
                  </div>
                  <Badge className="bg-green-500/20 text-green-400">
                    {useCase.outcome}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Calculator */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Investment Calculator</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Calculate your potential returns and see how tokenized real estate can grow your wealth.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-charcoal border-slate-dark">
              <CardHeader>
                <CardTitle className="text-2xl text-topaz">Investment Simulator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Initial Investment ($)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 bg-obsidian border border-slate-dark rounded-lg text-white"
                    placeholder="1,000"
                    defaultValue="1000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Monthly Investment ($)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 bg-obsidian border border-slate-dark rounded-lg text-white"
                    placeholder="500"
                    defaultValue="500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Investment Period (Years)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 bg-obsidian border border-slate-dark rounded-lg text-white"
                    placeholder="5"
                    defaultValue="5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Expected Annual Return (%)</label>
                  <input 
                    type="number" 
                    className="w-full p-3 bg-obsidian border border-slate-dark rounded-lg text-white"
                    placeholder="8.4"
                    defaultValue="8.4"
                  />
                </div>
                <Button className="w-full btn-topaz">
                  <Calculator className="w-5 h-5 mr-2" />
                  Calculate Returns
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-charcoal border-slate-dark">
              <CardHeader>
                <CardTitle className="text-2xl">Projected Results</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-obsidian rounded-lg">
                    <div className="text-2xl font-bold text-topaz">$31,240</div>
                    <div className="text-sm text-gray-400">Total Investment</div>
                  </div>
                  <div className="text-center p-4 bg-obsidian rounded-lg">
                    <div className="text-2xl font-bold text-green-400">$45,892</div>
                    <div className="text-sm text-gray-400">Portfolio Value</div>
                  </div>
                </div>
                <div className="text-center p-4 bg-obsidian rounded-lg">
                  <div className="text-3xl font-bold text-topaz">$14,652</div>
                  <div className="text-sm text-gray-400">Total Profit</div>
                  <div className="text-sm text-green-400">+46.9% Total Return</div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Monthly Passive Income:</span>
                    <span className="text-topaz font-semibold">$321</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Annual Dividend Yield:</span>
                    <span className="text-topaz font-semibold">8.4%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Property Appreciation:</span>
                    <span className="text-green-400 font-semibold">12.3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300">
              Get answers to common questions about tokenized real estate investment.
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What is property tokenization?",
                answer: "Property tokenization is the process of converting real estate assets into digital tokens on a blockchain. Each token represents a fractional ownership stake in the property, allowing investors to buy and sell shares like stocks."
              },
              {
                question: "How secure are tokenized investments?",
                answer: "Tokenized investments are secured by blockchain technology, making them tamper-proof and transparent. All ownership records are immutable and publicly verifiable. Additionally, properties are held in regulated SPVs (Special Purpose Vehicles) for legal protection."
              },
              {
                question: "What are the minimum investment requirements?",
                answer: "You can start investing with as little as $50. This low barrier to entry allows you to diversify across multiple properties and build a real estate portfolio gradually."
              },
              {
                question: "How do I receive rental income?",
                answer: "Rental income is automatically distributed to token holders monthly through smart contracts. The amount you receive is proportional to your token holdings in each property."
              },
              {
                question: "Can I sell my tokens anytime?",
                answer: "Yes, tokens can be traded 24/7 on our secondary marketplace. This provides unprecedented liquidity compared to traditional real estate investments, which can take months to sell."
              },
              {
                question: "What fees are involved?",
                answer: "We charge a 2% annual management fee and a 1% transaction fee on trades. There are no hidden fees, and all costs are transparently disclosed before investment."
              }
            ].map((faq, index) => (
              <Card key={index} className="bg-obsidian border-slate-dark">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-topaz">{faq.question}</h3>
                  <p className="text-gray-300">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AI Recommendation Section */}
      <section className="py-20 bg-obsidian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">AI-Powered Investment Recommendations</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Get personalized investment suggestions based on real-time market data, your budget, and investment goals.
            </p>
          </div>
          
          <RecommendationWidgets />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-topaz/20 to-topaz/5">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Investment Journey?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of investors who are already building wealth through tokenized real estate. 
            Start with as little as $50 and gain access to premium properties worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-topaz px-8 py-3 text-lg">
              <Coins className="w-5 h-5 mr-2" />
              Start Investing Now
            </Button>
            <Button variant="outline" className="btn-outline-topaz px-8 py-3 text-lg">
              <Download className="w-5 h-5 mr-2" />
              Download Whitepaper
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}