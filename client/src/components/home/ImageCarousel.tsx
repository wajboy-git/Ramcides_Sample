import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import heroBg from "@assets/generated_images/lush_green_agricultural_fields_under_golden_sunlight.png";
import labImg from "@assets/generated_images/modern_agricultural_research_laboratory.png";
import farmerImg from "@assets/generated_images/happy_farmer_in_field_with_technology.png";
import sustainImg from "@assets/generated_images/sustainable_farming_close_up.png";

const carouselImages = [
  { src: heroBg, title: "Flourishing Agriculture" },
  { src: labImg, title: "Scientific Innovation" },
  { src: farmerImg, title: "Farmer Empowerment" },
  { src: sustainImg, title: "Sustainable Farming" },
];

export function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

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
    <section className="relative h-72 md:h-96 w-full overflow-hidden bg-gray-900">
      {/* Carousel Container */}
      <div className="relative h-full">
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
            {/* Overlay with title */}
            <div className="absolute inset-0 bg-black/30 flex items-end">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white p-6 md:p-8"
              >
                <h3 className="font-heading font-bold text-2xl md:text-3xl">{item.title}</h3>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 hover:bg-white/40 backdrop-blur-sm rounded-full text-white transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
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
    </section>
  );
}
