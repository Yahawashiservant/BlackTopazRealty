import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Building, 
  Home, 
  Coins, 
  Fan, 
  Check, 
  Clock, 
  Shield, 
  Star,
  Users,
  Award
} from "lucide-react";
import CleaningBooking from "@/components/cleaning-booking";

export default function ServicesPage() {
  const [activeService, setActiveService] = useState("development");

  const services = [
    {
      id: "development",
      title: "Property Development",
      icon: Building,
      description: "End-to-end property development from concept to completion",
      features: [
        "Site acquisition and analysis",
        "Architectural design and planning",
        "Construction management",
        "Quality assurance and inspections",
        "Market analysis and positioning",
        "Regulatory compliance and permits"
      ],
      process: [
        "Initial consultation and feasibility study",
        "Site selection and acquisition",
        "Design and planning phase",
        "Construction and development",
        "Quality control and finishing",
        "Marketing and sales"
      ]
    },
    {
      id: "sales",
      title: "Sales & Purchase",
      icon: Home,
      description: "Expert guidance through buying and selling premium properties",
      features: [
        "Market analysis and pricing strategy",
        "Professional photography and staging",
        "Targeted marketing campaigns",
        "Buyer pre-qualification",
        "Negotiation and closing support",
        "Post-sale follow-up services"
      ],
      process: [
        "Property evaluation and pricing",
        "Marketing strategy development",
        "Property listing and promotion",
        "Buyer screening and showings",
        "Offer negotiation and acceptance",
        "Closing coordination and completion"
      ]
    },
    {
      id: "tokenization",
      title: "Property Tokenization",
      icon: Coins,
      description: "Revolutionary blockchain-based property investment opportunities",
      features: [
        "Fractional ownership opportunities",
        "Blockchain-secured transactions",
        "Transparent ownership records",
        "Automated dividend distributions",
        "Secondary market trading",
        "Regulatory compliance"
      ],
      process: [
        "Property valuation and legal review",
        "Token structure and pricing",
        "Smart contract development",
        "Regulatory approval and compliance",
        "Token launch and marketing",
        "Ongoing investor management"
      ]
    },
    {
      id: "cleaning",
      title: "Premium Cleaning Services",
      icon: Fan,
      description: "White-glove cleaning services for luxury properties",
      features: [
        "Trained professional staff",
        "Eco-friendly cleaning products",
        "Flexible scheduling options",
        "Quality assurance checks",
        "Insured and bonded team",
        "24/7 customer support"
      ],
      process: [
        "Initial property assessment",
        "Customized cleaning plan",
        "Scheduled service execution",
        "Quality control inspection",
        "Client feedback and adjustments",
        "Ongoing service optimization"
      ]
    }
  ];

  const cleaningServices = [
    {
      type: "Weekly Service",
      price: "$150",
      duration: "2-3 hours",
      description: "Regular maintenance cleaning to keep your property pristine",
      features: ["All rooms cleaned", "Kitchen deep clean", "Bathroom sanitization", "Dusting and vacuuming"]
    },
    {
      type: "Bi-Weekly Service",
      price: "$200",
      duration: "3-4 hours",
      description: "Comprehensive cleaning every two weeks",
      features: ["Detailed room cleaning", "Appliance cleaning", "Window cleaning", "Floor care"]
    },
    {
      type: "Monthly Service",
      price: "$300",
      duration: "4-5 hours",
      description: "Thorough monthly cleaning for busy property owners",
      features: ["Deep cleaning", "Organizational services", "Seasonal tasks", "Maintenance checks"]
    },
    {
      type: "Move-In/Out",
      price: "$400",
      duration: "5-6 hours",
      description: "Complete cleaning for property transitions",
      features: ["Inside appliances", "Cabinet interiors", "Light fixtures", "Full sanitization"]
    },
    {
      type: "Deep Cleaning",
      price: "$500",
      duration: "6-8 hours",
      description: "Intensive cleaning for special occasions or seasonal needs",
      features: ["Detailed everything", "Hard-to-reach areas", "Specialized treatments", "Quality guarantee"]
    }
  ];

  const currentService = services.find(s => s.id === activeService);

  return (
    <div className="min-h-screen pt-16 bg-obsidian">
      {/* Hero Section */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Full-Service Real Estate
            <span className="text-topaz block">Solutions</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From development to maintenance, we handle every aspect of your property journey 
            with unparalleled expertise and premium service.
          </p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <Card 
                  key={service.id}
                  className={`bg-slate-dark border-gray-700 text-center cursor-pointer transition-all duration-300 hover:scale-105 ${
                    activeService === service.id ? 'ring-2 ring-topaz' : ''
                  }`}
                  onClick={() => setActiveService(service.id)}
                >
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-topaz rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-obsidian" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-white">{service.title}</h3>
                    <p className="text-gray-400">{service.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Service Details */}
          {currentService && (
            <Card className="bg-slate-dark border-gray-700">
              <CardHeader>
                <CardTitle className="text-white text-2xl flex items-center">
                  <currentService.icon className="w-6 h-6 mr-3 text-topaz" />
                  {currentService.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="features" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-slate-medium">
                    <TabsTrigger value="features" className="text-white data-[state=active]:bg-topaz data-[state=active]:text-obsidian">
                      Features
                    </TabsTrigger>
                    <TabsTrigger value="process" className="text-white data-[state=active]:bg-topaz data-[state=active]:text-obsidian">
                      Process
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="features" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentService.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-gray-300">
                          <Check className="w-5 h-5 mr-3 text-topaz" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="process" className="mt-6">
                    <div className="space-y-4">
                      {currentService.process.map((step, index) => (
                        <div key={index} className="flex items-start">
                          <div className="w-8 h-8 bg-topaz rounded-full flex items-center justify-center mr-4 mt-1 flex-shrink-0">
                            <span className="text-obsidian font-bold text-sm">{index + 1}</span>
                          </div>
                          <div className="text-gray-300">{step}</div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* Cleaning Services Detail */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Premium Cleaning Services</h2>
            <p className="text-xl text-gray-300">
              Professional cleaning solutions tailored for luxury properties
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-white">Why Choose Our Cleaning Services?</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Star className="w-6 h-6 text-topaz mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Luxury Property Specialists</h4>
                    <p className="text-gray-400">Our team understands the unique needs of high-end properties and provides meticulous attention to detail.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Shield className="w-6 h-6 text-topaz mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Fully Insured & Bonded</h4>
                    <p className="text-gray-400">Complete peace of mind with comprehensive insurance coverage and background-checked staff.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-topaz mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Flexible Scheduling</h4>
                    <p className="text-gray-400">Services available 7 days a week to accommodate your schedule and property management needs.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Award className="w-6 h-6 text-topaz mr-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-white mb-1">Quality Guarantee</h4>
                    <p className="text-gray-400">We stand behind our work with a 100% satisfaction guarantee on all services.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Professional cleaning team" 
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1563453392212-326f5e854473?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Professional cleaning supplies" 
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Cleaning luxury kitchen" 
                className="rounded-lg w-full h-48 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1620626011761-996317b8d101?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Clean luxury bathroom" 
                className="rounded-lg w-full h-48 object-cover"
              />
            </div>
          </div>

          {/* Cleaning Service Plans */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {cleaningServices.map((service, index) => (
              <Card key={index} className="bg-slate-dark border-gray-700 hover:scale-105 transition-transform duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-white">{service.type}</CardTitle>
                    <Badge className="bg-topaz text-obsidian">{service.price}</Badge>
                  </div>
                  <div className="flex items-center text-gray-400">
                    <Clock className="w-4 h-4 mr-1" />
                    {service.duration}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-gray-400">
                        <Check className="w-4 h-4 mr-2 text-topaz" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <CleaningBooking 
                      trigger={
                        <Button className="w-full btn-topaz">
                          Book {service.type}
                        </Button>
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <CleaningBooking 
              trigger={
                <Button className="btn-topaz text-lg px-8 py-4">
                  <Fan className="w-5 h-5 mr-2" />
                  Schedule Custom Service
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">Ready to Experience Premium Service?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact our team to discuss your property needs and discover how we can help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="btn-topaz text-lg px-8 py-4">
              Get Started Today
            </Button>
            <Button variant="outline" className="btn-outline-topaz text-lg px-8 py-4">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
