import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroBg from "@assets/generated_images/lush_green_agricultural_fields_under_golden_sunlight.png";
import badge from "@assets/generated_images/golden_50th_anniversary_seal_badge.png";

export function Hero() {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      </div>

      <div className="container relative mx-auto h-full px-4 md:px-6 flex items-center">
        <div className="max-w-2xl text-white pt-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-accent/20 text-accent border border-accent/50 px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wider backdrop-blur-sm">
                Since 1974
              </span>
              <div className="h-px w-12 bg-accent/50"></div>
            </div>

            <h1 className="font-heading font-bold text-5xl md:text-7xl leading-tight mb-6">
              50 Years of <br />
              <span className="text-accent italic font-display">Scientific Innovation</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg leading-relaxed font-light">
              Empowering global agriculture with research-backed crop solutions. We are Ramcides - committed to sustainable prosperity for every farmer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold text-base h-12 px-8 rounded-full">
                Explore Products
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white font-semibold text-base h-12 px-8 rounded-full bg-transparent">
                Partner With Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Floating Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute right-4 bottom-12 md:right-12 md:bottom-24 hidden md:block"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 animate-in fade-in zoom-in duration-1000">
            <img 
              src={badge} 
              alt="50 Years Golden Jubilee" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-white/70 rounded-full" />
        </div>
      </motion.div>
    </div>
  );
}
