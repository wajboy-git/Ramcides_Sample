import { motion } from "framer-motion";
import { ArrowRight, Sprout, Bug, Skull, Droplets } from "lucide-react";

const categories = [
  {
    id: "insecticides",
    title: "Insecticides",
    description: "Advanced protection against crop-damaging pests.",
    icon: Bug,
    color: "bg-red-50 text-red-600",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "herbicides",
    title: "Herbicides",
    description: "Selective weed control for healthier yields.",
    icon: Skull,
    color: "bg-amber-50 text-amber-600",
    image: "https://images.unsplash.com/photo-1500595046891-05820e72135c?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "fungicides",
    title: "Fungicides",
    description: "Preventing and curing fungal diseases.",
    icon: Sprout,
    color: "bg-emerald-50 text-emerald-600",
    image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: "pgr",
    title: "Plant Growth Regulators",
    description: "Boosting growth and maximizing productivity.",
    icon: Droplets,
    color: "bg-green-50 text-green-600",
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=2070&auto=format&fit=crop"
  },
];

import { Leaf } from "lucide-react";

export function ProductCategoryGrid() {
  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
          <div className="max-w-2xl">
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-2 block">Our Solutions</span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary leading-tight">
              Comprehensive Crop Care <br />
              <span className="text-gray-400 font-light">For Every Stage</span>
            </h2>
          </div>
          <button className="hidden md:flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group mt-4 md:mt-0">
            View All Products 
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative h-[200px] rounded-2xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-all duration-500"
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-gray-200">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.backgroundColor = '#d1d5db';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mb-3 backdrop-blur-sm bg-white/90 group-hover:scale-110 transition-transform`}>
                  <category.icon size={24} />
                </div>
                
                <h3 className="font-heading font-bold text-lg mb-1 group-hover:text-accent transition-colors">
                  {category.title}
                </h3>
                
                <p className="text-gray-300 text-xs mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  {category.description}
                </p>

                <div className="flex items-center text-xs font-semibold text-accent gap-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-200">
                  Explore <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 text-center md:hidden">
            <button className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group">
                View All Products 
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
        </div>
      </div>
    </section>
  );
}
