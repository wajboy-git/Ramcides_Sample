import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { ImageCarousel } from "@/components/home/ImageCarousel";
import { StatsSection } from "@/components/home/StatsSection";
import { ProductCategoryGrid } from "@/components/home/ProductCategoryGrid";
import { InnovationSection } from "@/components/home/InnovationSection";

export default function Home() {
  return (
    <Layout>
      <Hero />
      <ImageCarousel />
      <StatsSection />
      <ProductCategoryGrid />
      <InnovationSection />
      
      {/* Call to Action Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
            Partnering for a <span className="text-accent italic font-display">Prosperous</span> Harvest
          </h2>
          <p className="text-emerald-100 max-w-2xl mx-auto mb-10 text-lg">
            Join 5000+ dealers and millions of farmers who trust Ramcides for their crop protection needs. Let's grow together.
          </p>
          <button className="bg-accent hover:bg-accent/90 text-white font-bold py-4 px-10 rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-lg">
            Become a Dealer
          </button>
        </div>
      </section>
    </Layout>
  );
}
