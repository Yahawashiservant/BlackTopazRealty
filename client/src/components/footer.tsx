import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal py-12 border-t border-slate-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-topaz mb-4">J&PJ Solutions Inc.</h3>
            <p className="text-gray-400 mb-6">
              Elevating luxury real estate through innovative technology, exceptional service, 
              and unparalleled expertise in property development, sales, and tokenization.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-topaz transition-colors duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-topaz transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-topaz transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-topaz transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/services">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    Property Development
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/properties">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    Buying & Selling
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    Property Management
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/tokenization">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    Tokenization
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    Cleaning Services
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/contact">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    About Us
                  </span>
                </Link>
              </li>
              <li>
                <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                  Our Team
                </span>
              </li>
              <li>
                <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                  Careers
                </span>
              </li>
              <li>
                <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                  News
                </span>
              </li>
              <li>
                <Link href="/contact">
                  <span className="hover:text-topaz transition-colors duration-300 cursor-pointer">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-dark mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400">
            &copy; 2024 J&PJ Solutions Inc. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 hover:text-topaz transition-colors duration-300 cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-gray-400 hover:text-topaz transition-colors duration-300 cursor-pointer">
              Terms of Service
            </span>
            <span className="text-gray-400 hover:text-topaz transition-colors duration-300 cursor-pointer">
              Cookie Policy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
