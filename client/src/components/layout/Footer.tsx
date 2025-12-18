import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-white text-primary h-10 w-10 rounded-sm flex items-center justify-center font-bold text-xl">
                R
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none text-white tracking-tight">
                  RAMCIDES
                </span>
                <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">
                  CropScience Pvt. Ltd.
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering farmers with 50 years of scientific innovation. We provide sustainable crop solutions for a better tomorrow.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 hover:bg-accent hover:text-white transition-colors p-2 rounded-full">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-accent hover:text-white transition-colors p-2 rounded-full">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-accent hover:text-white transition-colors p-2 rounded-full">
                <Linkedin size={18} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-accent hover:text-white transition-colors p-2 rounded-full">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 border-l-4 border-accent pl-3">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">About Company
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">Our Products
                </Link>
              </li>
              <li>
                <Link href="/research" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">R&D & Innovation
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">Sustainability
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">Careers
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 border-l-4 border-accent pl-3">Products</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Insecticides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Herbicides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Fungicides</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Plant Growth Regulators</a></li>
              <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Bio-Fertilizers</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 border-l-4 border-accent pl-3">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-gray-400">
                <MapPin className="text-accent shrink-0 mt-1" size={16} />
                <span>
                  No. 123, Agribiz Tech Park,<br />
                  Chennai, Tamil Nadu - 600001, India.
                </span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Phone className="text-accent shrink-0" size={16} />
                <span>+91 44 1234 5678</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400">
                <Mail className="text-accent shrink-0" size={16} />
                <span>info@ramcides.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Ramcides CropScience Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
