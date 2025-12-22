import { Link } from "wouter";
import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin, Youtube } from "lucide-react";
import logoImg from "@assets/image_1766249418919.png";

const XLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.6l-5.17-6.763-5.91 6.763h-3.308l7.73-8.835L.424 2.25h6.7l4.68 6.19L17.62 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

export function Footer() {
  const socialLinks = [
    { id: "facebook", icon: <Facebook size={18} />, href: "https://facebook.com/ramcides", label: "Facebook" },
    { id: "x", icon: <XLogo />, href: "https://x.com/ramcides", label: "X" },
    { id: "instagram", icon: <Instagram size={18} />, href: "https://instagram.com/ramcides", label: "Instagram" },
    { id: "youtube", icon: <Youtube size={18} />, href: "https://youtube.com/@ramcides", label: "YouTube" },
  ];

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="mb-6">
              <img src={logoImg} alt="Ramcides CropScience" className="h-24 w-auto object-contain" />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering farmers with 50 years of scientific innovation. We provide sustainable crop solutions for a better tomorrow.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a 
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-accent hover:text-white transition-colors p-2 rounded-full"
                  title={link.label}
                >
                  {link.icon}
                </a>
              ))}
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
                <Link href="/media" className="text-gray-400 hover:text-accent transition-colors text-sm cursor-pointer">Media Center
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
