import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Search, Filter, Check } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

// Mock Data
const products = [
  {
    id: 1,
    name: "Ramcides Super 505",
    category: "Insecticides",
    crops: ["Cotton", "Paddy"],
    ingredient: "Chlorpyrifos 50% + Cypermethrin 5% EC",
    image: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?q=80&w=2072&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "FungiKill Gold",
    category: "Fungicides",
    crops: ["Grapes", "Potato"],
    ingredient: "Mancozeb 75% WP",
    image: "https://images.unsplash.com/photo-1615811361523-6bd03d7748e7?q=80&w=2074&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "WeedOut Max",
    category: "Herbicides",
    crops: ["Wheat", "Soybean"],
    ingredient: "Glyphosate 41% SL",
    image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?q=80&w=2071&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "RamBoost Grow",
    category: "Plant Growth Regulators",
    crops: ["All Crops"],
    ingredient: "Gibberellic Acid 0.001% L",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Terminator X",
    category: "Insecticides",
    crops: ["Sugarcane", "Maize"],
    ingredient: "Imidacloprid 17.8% SL",
    image: "https://images.unsplash.com/photo-1595855799307-2e11a3d92857?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "RootHealth Plus",
    category: "Bio-Fertilizers",
    crops: ["Vegetables", "Fruits"],
    ingredient: "Mycorrhiza",
    image: "https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?q=80&w=2070&auto=format&fit=crop"
  },
];

const categories = ["Insecticides", "Herbicides", "Fungicides", "Plant Growth Regulators", "Bio-Fertilizers"];
const crops = ["Cotton", "Paddy", "Wheat", "Soybean", "Grapes", "Potato", "Vegetables"];

export default function Products() {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.ingredient.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Header */}
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-4xl font-heading font-bold text-primary mb-4">Product Finder</h1>
            <p className="text-gray-600 max-w-2xl">
              Explore our comprehensive range of crop protection and nutritional solutions designed to maximize your yield.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg">Filters</h3>
                  <Filter size={16} className="text-gray-400" />
                </div>
                
                {/* Search */}
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input 
                    placeholder="Search products..." 
                    className="pl-9 bg-gray-50 border-gray-200"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-gray-500">Categories</h4>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox 
                          id={category} 
                          checked={selectedCategories.includes(category)}
                          onCheckedChange={() => toggleCategory(category)}
                          className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <Label 
                          htmlFor={category} 
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer text-gray-700"
                        >
                          {category}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Crop Type (Visual Only for now) */}
                <div>
                  <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-gray-500">Crop Type</h4>
                  <div className="flex flex-wrap gap-2">
                    {crops.map((crop) => (
                      <Badge key={crop} variant="outline" className="cursor-pointer hover:bg-gray-100 font-normal text-gray-600">
                        {crop}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* Help Box */}
              <div className="bg-primary text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full"></div>
                <h4 className="font-bold text-lg mb-2 relative z-10">Need Expert Advice?</h4>
                <p className="text-sm text-emerald-100 mb-4 relative z-10">Our agronomists are here to help you choose the right solution for your crop.</p>
                <Button variant="secondary" size="sm" className="w-full relative z-10 font-bold text-primary">Contact Expert</Button>
              </div>
            </div>

            {/* Product Grid */}
            <div className="lg:col-span-3">
              <div className="flex justify-between items-center mb-6">
                <p className="text-sm text-gray-500">Showing <span className="font-bold text-gray-900">{filteredProducts.length}</span> results</p>
                <div className="flex items-center gap-2">
                   {/* Sort Placeholder */}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group flex flex-col h-full"
                  >
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-white/90 text-primary backdrop-blur-sm shadow-sm hover:bg-white border-0 font-bold">
                          {product.category}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="p-5 flex-grow flex flex-col">
                      <h3 className="font-heading font-bold text-xl text-gray-800 mb-1 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-4 font-mono">
                        {product.ingredient}
                      </p>
                      
                      <div className="mt-auto pt-4 border-t border-gray-100">
                        <div className="flex flex-wrap gap-1 mb-4">
                          {product.crops.map(crop => (
                            <span key={crop} className="text-[10px] uppercase font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-sm">
                              {crop}
                            </span>
                          ))}
                        </div>
                        <Button className="w-full bg-white text-primary border border-primary hover:bg-primary hover:text-white transition-colors">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {filteredProducts.length === 0 && (
                <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                   <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
                      <Filter size={48} strokeWidth={1} />
                   </div>
                   <h3 className="text-lg font-medium text-gray-900">No products found</h3>
                   <p className="text-gray-500 mt-1">Try adjusting your filters or search query.</p>
                   <Button 
                      variant="link" 
                      className="mt-4 text-primary"
                      onClick={() => {
                        setSelectedCategories([]);
                        setSearchQuery("");
                      }}
                    >
                      Clear all filters
                   </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
