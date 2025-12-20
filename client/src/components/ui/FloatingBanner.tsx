import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Calendar } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";

export function FloatingBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed bottom-6 right-6 z-40 max-w-sm"
      >
        <div className="bg-gradient-to-r from-accent to-yellow-500 rounded-xl shadow-2xl p-6 text-white border border-yellow-300/50">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <MapPin className="text-white" size={20} />
              <h3 className="font-heading font-bold text-lg">CAC 2026</h3>
            </div>
            <button
              onClick={() => setIsVisible(false)}
              className="hover:bg-white/20 p-1 rounded-full transition-colors"
            >
              <X size={18} />
            </button>
          </div>
          
          <p className="text-sm font-medium mb-1">Shanghai, China</p>
          <div className="flex items-center gap-1 text-xs text-white/90 mb-4">
            <Calendar size={14} />
            <span>March 2026</span>
          </div>
          
          <p className="text-sm mb-4 text-white/95">
            Join us at the China Agricultural Chemicals Exhibition! Discover innovation in crop protection.
          </p>
          
          <Button 
            size="sm" 
            className="w-full bg-white text-accent hover:bg-gray-100 font-bold"
          >
            Learn More
          </Button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
