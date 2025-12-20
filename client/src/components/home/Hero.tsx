import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import logo from "@assets/image_1766248664304.png";

export function Hero() {
  return (
    <div className="relative h-[45vh] md:h-[50vh] w-full overflow-hidden bg-gradient-to-r from-gray-900 via-primary/10 to-emerald-900">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      <div className="container relative mx-auto h-full px-4 md:px-6 flex items-center justify-between">
        <div className="max-w-2xl text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="bg-accent/20 text-accent border border-accent/50 px-4 py-1 rounded-full text-sm font-semibold uppercase tracking-wider backdrop-blur-sm">
                Since 1974
              </span>
            </div>

            <h1 className="font-heading font-bold text-4xl md:text-5xl leading-tight mb-4">
              Five Decades of <br />
              <span className="text-accent italic font-display">Farmer's Trust</span>
            </h1>

            <p className="text-base md:text-lg text-gray-200 mb-6 max-w-lg leading-relaxed font-light">
              Empowering global agriculture with research-backed crop solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-semibold text-sm h-11 px-7 rounded-full w-fit">
                Explore Products
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 hover:text-white font-semibold text-sm h-11 px-7 rounded-full bg-transparent w-fit">
                Partner With Us
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Logos */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden lg:block absolute right-4 md:right-12 h-full"
        >
          <div className="relative w-96 h-full flex items-center justify-center">
            <img 
              src={logo} 
              alt="Ramcides Golden Jubilee & AllWin" 
              className="w-full h-auto object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
