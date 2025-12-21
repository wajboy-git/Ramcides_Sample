import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import researchImg from "@assets/generated_images/modern_agricultural_research_laboratory.png";
import farmerImg from "@assets/generated_images/happy_farmer_in_field_with_technology.png";

export function InnovationSection() {
  return (
    <section className="py-16 bg-gray-900 text-white relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-sm mb-3 block">
              Science Meets Nature
            </span>
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-5 leading-tight">
              Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">R&D</span> <br />
              Powered by <span className="font-display italic text-accent">Innovation</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              At our state-of-the-art research facilities, we decode the complexities of nature to create solutions that are both effective and sustainable. With 5 patents granted and relentless trials, we ensure that every drop counts for the farmer.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30">
                  <span className="text-2xl font-bold text-emerald-400">5</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-0.5">Patents Granted</h4>
                  <p className="text-gray-400 text-sm">Recognized for breakthrough formulations in crop protection.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30">
                  <span className="text-2xl font-bold text-blue-400">2</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-0.5">R&D Centers</h4>
                  <p className="text-gray-400 text-sm">Dedicated facilities for synthesis and field trial analytics.</p>
                </div>
              </div>
            </div>

            <Button className="mt-8 bg-white text-gray-900 hover:bg-gray-100 font-bold px-8 py-5 rounded-full">
              Discover Our Technology
            </Button>
          </div>

          {/* Visual Content - Grid Layout */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
                <motion.div 
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-4 mt-12"
                >
                    <div className="rounded-2xl overflow-hidden h-56 w-full shadow-2xl border border-white/10">
                        <img src={researchImg} alt="Lab Research" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                    <div className="bg-emerald-900/50 p-5 rounded-2xl border border-emerald-500/20 backdrop-blur-sm">
                        <h5 className="font-bold text-base text-emerald-300 mb-1">Sustainable Future</h5>
                        <p className="text-xs text-gray-300">Developing bio-solutions that protect crops while preserving soil health.</p>
                    </div>
                </motion.div>

                <motion.div 
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="space-y-4"
                >
                    <div className="bg-accent/10 p-5 rounded-2xl border border-accent/20 backdrop-blur-sm">
                        <h5 className="font-bold text-base text-accent mb-1">Farmer First</h5>
                        <p className="text-xs text-gray-300">Technology that translates to better yield and income for the growers.</p>
                    </div>
                    <div className="rounded-2xl overflow-hidden h-72 w-full shadow-2xl border border-white/10">
                        <img src={farmerImg} alt="Farmer in field" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
