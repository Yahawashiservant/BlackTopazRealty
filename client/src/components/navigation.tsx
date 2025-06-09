import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Fan, LogIn } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "/properties", label: "Properties" },
    { href: "/services", label: "Services" },
    { href: "/tokenization", label: "Tokenization", highlight: true },
    { href: "/ai-advisor", label: "AI Advisor", highlight: true },
    { href: "/contact", label: "Contact" },
  ];

  const navClass = `fixed top-0 w-full z-50 transition-all duration-300 ${
    isScrolled 
      ? "bg-charcoal/95 backdrop-blur-md border-b border-slate-dark" 
      : "bg-transparent"
  }`;

  return (
    <nav className={navClass}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/">
            <h1 className="text-2xl font-bold text-topaz cursor-pointer">
              J&PJ Solutions Inc.
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <span
                    className={`transition-colors duration-300 cursor-pointer ${
                      item.highlight 
                        ? "text-topaz hover:text-yellow-400 font-semibold relative" 
                        : "text-white hover:text-topaz"
                    } ${
                      location === item.href ? "text-topaz" : ""
                    }`}
                  >
                    {item.label}
                    {item.highlight && (
                      <span className="absolute -top-1 -right-2 w-2 h-2 bg-topaz rounded-full animate-pulse"></span>
                    )}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/services">
              <Button className="btn-topaz">
                <Fan className="w-4 h-4 mr-2" />
                Schedule Cleaning
              </Button>
            </Link>
            <Button variant="outline" className="btn-outline-topaz">
              <LogIn className="w-4 h-4 mr-2" />
              Sign In
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] bg-charcoal border-slate-dark">
                <div className="flex flex-col space-y-6 mt-8">
                  <Link href="/">
                    <h1 className="text-xl font-bold text-topaz">
                      Black Topaz Realty
                    </h1>
                  </Link>
                  
                  <div className="flex flex-col space-y-4">
                    {navItems.map((item) => (
                      <Link key={item.href} href={item.href}>
                        <span
                          className={`text-white hover:text-topaz transition-colors duration-300 cursor-pointer text-lg ${
                            location === item.href ? "text-topaz" : ""
                          }`}
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="flex flex-col space-y-3 pt-6 border-t border-slate-dark">
                    <Link href="/services">
                      <Button className="btn-topaz w-full" onClick={() => setIsMobileMenuOpen(false)}>
                        <Fan className="w-4 h-4 mr-2" />
                        Schedule Cleaning
                      </Button>
                    </Link>
                    <Button variant="outline" className="btn-outline-topaz w-full">
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
