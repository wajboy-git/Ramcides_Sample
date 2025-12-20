import { Link, useLocation } from "wouter";
import { Search, Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Corporate Info", href: "/corporate" },
    { name: "Products", href: "/products" },
    { name: "R&D", href: "/research" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Media", href: "/media" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
              <div className="bg-primary h-10 w-10 rounded-sm flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl leading-none text-primary tracking-tight">
                  RAMCIDES
                </span>
                <span className="text-[10px] font-semibold text-accent tracking-widest uppercase">
                  CropScience Pvt. Ltd.
                </span>
              </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                    location === link.href
                      ? "text-primary font-bold"
                      : "text-muted-foreground"
                  }`}>
                  {link.name}
              </Link>
            ))}
            
            <Link href="/products">
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white font-semibold rounded-full px-6">
                    Product Finder
                </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-lg animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-lg font-medium text-foreground hover:text-primary py-2 border-b border-dashed border-gray-100 cursor-pointer" onClick={() => setIsOpen(false)}>
                  {link.name}
              </Link>
            ))}
            <Link href="/products">
                <Button className="w-full bg-primary mt-2">Product Finder</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
