import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import cacLogo from "@assets/image_1766330353294.png";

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
        className="fixed right-6 bottom-6 z-40"
      >
        <Link href="/events/cac-2026" className="block relative group">
          <div className="bg-white/70 backdrop-blur-md rounded-lg shadow-lg border border-white/20 hover:shadow-xl transition-all overflow-hidden hover:bg-white/80 p-3">
            <button
              onClick={(e) => {
                e.preventDefault();
                setIsVisible(false);
              }}
              className="absolute top-1 right-1 hover:bg-gray-200/50 p-1 rounded-full transition-colors z-10 opacity-0 group-hover:opacity-100"
            >
              <X size={14} className="text-gray-600" />
            </button>

            <div className="text-xs font-semibold text-gray-700 mb-1.5 whitespace-nowrap">
              Visit at
            </div>
            
            <div className="flex items-center gap-1.5 mb-1.5">
              <img 
                src={cacLogo} 
                alt="CAC 2026" 
                className="h-6 w-auto object-contain"
              />
            </div>

            <p className="text-xs text-gray-600 font-medium">
              Mar 17-19, 2026
            </p>
          </div>
        </Link>
      </motion.div>
    </AnimatePresence>
  );
}
