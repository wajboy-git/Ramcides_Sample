import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import cacLogoImg from "@assets/image_1766249705683.png";

export function FloatingBanner() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0, x: 50 }}
        animate={{ y: 0, opacity: 1, x: 0 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="fixed right-6 top-32 z-40 max-w-xs"
      >
        <div className="bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden hover:shadow-3xl transition-shadow group cursor-pointer">
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-3 right-3 hover:bg-gray-100 p-1.5 rounded-full transition-colors z-10 bg-white/80"
          >
            <X size={16} className="text-gray-600" />
          </button>

          <Link href="/events/cac-2026" className="block">
            <div className="aspect-square overflow-hidden bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center">
              <img 
                src={cacLogoImg} 
                alt="CAC 2026 Shanghai" 
                className="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            
            <div className="p-4 bg-gradient-to-r from-primary/5 to-accent/5">
              <h3 className="font-heading font-bold text-sm text-primary mb-1">Visit us at CAC 2026</h3>
              <p className="text-xs text-gray-600 mb-2">
                Shanghai, China
              </p>
              <p className="text-xs font-semibold text-accent mb-3">
                March 17-19, 2026
              </p>
              <p className="text-xs text-gray-700 leading-relaxed">
                Join us at the world's largest agrochemical & crop protection exhibition.
              </p>
            </div>
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
