import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import heroBg from "@assets/generated_images/lush_green_agricultural_fields_under_golden_sunlight.png";
import labImg from "@assets/generated_images/modern_agricultural_research_laboratory.png";
import farmerImg from "@assets/generated_images/happy_farmer_in_field_with_technology.png";
import sustainImg from "@assets/generated_images/sustainable_farming_close_up.png";
import logo from "@assets/image_1766248664304.png";

const carouselImages = [heroBg, labImg, farmerImg, sustainImg];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoplay]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoplay(false);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setAutoplay(false);
  };

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Carousel */}
      <div className="absolute inset-0">
        {carouselImages.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: idx === currentIndex ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img 
              src={img} 
              alt={`Carousel ${idx}`}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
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
              Five Decades of <br />
              <span className="text-accent italic font-display">Farmer's Trust</span>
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

        {/* Golden Jubilee Logo */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="absolute right-4 bottom-12 md:right-12 md:bottom-24 hidden md:block"
        >
          <div className="relative w-48 h-48 md:w-64 md:h-64 animate-in fade-in zoom-in duration-1000">
            <img 
              src={logo} 
              alt="Ramcides Golden Jubilee" 
              className="w-full h-full object-contain drop-shadow-2xl"
            />
          </div>
        </motion.div>
      </div>

      {/* Carousel Controls */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 z-20">
        <button
          onClick={prevSlide}
          className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="flex gap-2">
          {carouselImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === currentIndex
                  ? "bg-accent w-8"
                  : "bg-white/40 w-2 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="p-2 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}
