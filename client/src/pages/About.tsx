import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Users, Award, History, Target } from "lucide-react";
import heroBg from "@assets/generated_images/lush_green_agricultural_fields_under_golden_sunlight.png";

const milestones = [
  { year: "1974", title: "Inception", description: "Ramcides was founded with a vision to serve Indian agriculture." },
  { year: "1995", title: "National Expansion", description: "Expanded operations to 10 states across India." },
  { year: "2005", title: "R&D Center", description: "Established state-of-the-art research facility in Chennai." },
  { year: "2015", title: "Global Reach", description: "Started exports to Southeast Asia and Africa." },
  { year: "2024", title: "Golden Jubilee", description: "Celebrating 50 years of trust and innovation." },
];

export default function About() {
  return (
    <Layout>
      {/* Hero Header */}
      <div className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <span className="block text-accent font-bold tracking-widest uppercase mb-4 animate-in slide-in-from-bottom-5 fade-in duration-700">Who We Are</span>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6 animate-in slide-in-from-bottom-5 fade-in duration-700 delay-100">
            50 Years of Excellence
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-gray-200 font-light animate-in slide-in-from-bottom-5 fade-in duration-700 delay-200">
            From humble beginnings to a global agritech leader, our journey is defined by one core purpose: Farmer Prosperity.
          </p>
        </div>
      </div>

      {/* Vision & Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-primary/5 p-10 rounded-2xl border-l-4 border-primary">
              <div className="w-12 h-12 bg-primary text-white rounded-lg flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h2 className="font-heading font-bold text-2xl text-primary mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                To be a global leader in sustainable crop protection solutions, driving agricultural productivity while preserving the environment for future generations.
              </p>
            </div>
            
            <div className="bg-accent/5 p-10 rounded-2xl border-l-4 border-accent">
              <div className="w-12 h-12 bg-accent text-white rounded-lg flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h2 className="font-heading font-bold text-2xl text-accent-foreground mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                Innovating constantly to provide effective, affordable, and safe agricultural inputs that empower farmers to feed the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-4">Our Journey</h2>
            <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
          </div>

          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 md:translate-x-0" />

            <div className="space-y-12">
              {milestones.map((item, index) => (
                <motion.div 
                  key={item.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-0 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                >
                  {/* Content */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}>
                    <span className="text-accent font-bold text-xl block mb-2">{item.year}</span>
                    <h3 className="font-bold text-2xl text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-white border-4 border-primary rounded-full -translate-x-1/2 z-10 shadow-sm" />
                  
                  {/* Empty space for the other side */}
                  <div className="w-full md:w-1/2 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-12">Leadership</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="group">
                <div className="h-80 bg-gray-100 rounded-xl mb-6 overflow-hidden relative">
                   {/* Placeholder for leader image */}
                   <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 group-hover:scale-105 transition-transform duration-500">
                     <Users size={64} opacity={0.2} />
                   </div>
                </div>
                <h3 className="font-bold text-xl text-gray-900">Executive Name</h3>
                <p className="text-accent font-medium text-sm">Designation</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
