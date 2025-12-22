import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/lush_green_agricultural_fields_under_golden_sunlight.png";
import labImg from "@assets/generated_images/modern_agricultural_research_laboratory.png";
import farmerImg from "@assets/generated_images/happy_farmer_in_field_with_technology.png";
import sustainImg from "@assets/generated_images/sustainable_farming_close_up.png";
import jubileeLogo from "@assets/image_1766249705683.png";
import cacLogo from "@assets/image_1766330353294.png";

const carouselImages = [
  { src: heroBg, title: "Flourishing Agriculture" },
  { src: labImg, title: "Scientific Innovation" },
  { src: farmerImg, title: "Farmer Empowerment" },
  { src: sustainImg, title: "Sustainable Farming" },
];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [cacVisible, setCacVisible] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [autoplay]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
    setAutoplay(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setAutoplay(false);
  };

  return (
    <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
      {/* Carousel Background */}
      <div className="absolute inset-0">
        {carouselImages.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0 }}
            animate={{ opacity: idx === currentIndex ? 1 : 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <img 
              src={item.src} 
              alt={item.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative mx-auto h-full px-4 md:px-6 flex items-center">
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

            <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl leading-tight mb-4">
              Five Decades of <br />
              <span className="text-accent italic font-display">Farmer's Trust</span>
            </h1>

            <p className="text-base md:text-lg text-gray-200 mb-8 max-w-lg leading-relaxed font-light">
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
      </div>

      {/* CAC 2026 Banner - Top Right */}
      {cacVisible && (
        <motion.div 
          initial={{ opacity: 0, x: 50, y: -30 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 50 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="absolute right-[calc(1rem-25px)] top-4 md:right-[calc(2rem-25px)] md:top-4 z-20"
        >
          <Link href="/events/cac-2026" className="block relative group">
            <div className="bg-white/70 backdrop-blur-md rounded-lg shadow-lg border border-white/20 hover:shadow-xl transition-all overflow-hidden hover:bg-white/80 p-3">
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setCacVisible(false);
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
      )}

      {/* 50 Years Golden Jubilee Emblem - Bottom Right */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="absolute right-4 bottom-16 md:right-8 md:bottom-20 z-10 hidden md:block"
      >
        <div className="relative w-32 h-32 md:w-40 md:h-40 drop-shadow-2xl">
          <img 
            src={jubileeLogo} 
            alt="50 Years Golden Jubilee - Ramcides CropScience" 
            className="w-full h-full object-contain"
          />
        </div>
      </motion.div>

      {/* Carousel Controls - Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Carousel Controls - Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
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
    </div>
  );
}
