import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import logoImg from "@assets/image_1766249418919.png";

const products = [
  { id: 1, name: "Ramcides Super 505", category: "Insecticides" },
  { id: 2, name: "FungiKill Gold", category: "Fungicides" },
  { id: 3, name: "WeedOut Max", category: "Herbicides" },
  { id: 4, name: "RamBoost Grow", category: "Plant Growth Regulators" },
  { id: 5, name: "Terminator X", category: "Insecticides" },
  { id: 6, name: "RootHealth Plus", category: "Bio-Fertilizers" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showProductDropdown, setShowProductDropdown] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [location] = useLocation();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "About Us", href: "/about" },
    { name: "Corporate Info", href: "/corporate" },
    { name: "R&D", href: "/research" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Media", href: "/media" },
    { name: "Contact", href: "/contact" },
  ];

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <img src={logoImg} alt="Ramcides CropScience" className="h-20 w-auto object-contain" />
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
            
            {/* Product Finder Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white font-semibold text-sm h-10 px-6 rounded-full transition-all group-hover:shadow-lg">
                Product Finder
                <ChevronDown size={16} className="group-hover:rotate-180 transition-transform" />
              </button>

              {/* Dropdown Menu */}
              <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden w-80">
                  {/* Search */}
                  <div className="p-4 border-b border-gray-100 bg-gray-50">
                    <Input
                      placeholder="Search products..."
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      className="bg-white border-gray-300"
                    />
                  </div>

                  {/* Products List */}
                  <div className="max-h-96 overflow-y-auto">
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <Link
                          key={product.id}
                          href="/products"
                          className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0"
                        >
                          <div className="text-primary font-bold mt-1">→</div>
                          <div className="flex-grow">
                            <p className="font-semibold text-sm text-gray-900">{product.name}</p>
                            <p className="text-xs text-gray-500">{product.category}</p>
                          </div>
                        </Link>
                      ))
                    ) : (
                      <div className="px-4 py-8 text-center text-gray-500 text-sm">
                        No products found
                      </div>
                    )}
                  </div>

                  {/* View All Link */}
                  <div className="border-t border-gray-100 p-3 bg-gray-50">
                    <Link href="/products" className="text-center text-sm font-semibold text-primary hover:text-primary/90 block py-2">
                      View All Products →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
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
        <div className="lg:hidden absolute top-24 left-0 w-full bg-white border-b border-gray-100 shadow-lg animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 gap-4">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="text-lg font-medium text-foreground hover:text-primary py-2 border-b border-dashed border-gray-100 cursor-pointer" onClick={() => setIsOpen(false)}>
                  {link.name}
              </Link>
            ))}
            
            {/* Mobile Product Finder */}
            <div className="pt-2">
              <p className="font-semibold text-gray-700 text-sm mb-3 px-2">Product Finder</p>
              <Input
                placeholder="Search products..."
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                className="mb-3"
              />
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {filteredProducts.slice(0, 5).map((product) => (
                  <Link
                    key={product.id}
                    href="/products"
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link href="/products" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-primary mt-2">View All Products</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
