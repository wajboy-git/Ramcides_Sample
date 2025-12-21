import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Calendar, Tag, Quote, Image as ImageIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const pressReleases = [
  {
    id: 1,
    title: "Ramcides to Participate in CAC 2026 - China Agricultural Chemicals Exhibition",
    date: "December 18, 2024",
    category: "Event",
    excerpt: "Ramcides CropScience is proud to announce its participation in the prestigious China Agricultural Chemicals Exhibition (CAC 2026) in Shanghai, March 2026.",
    link: "/events/cac-2026"
  },
  {
    id: 2,
    title: "Launch of FungiKill Gold - Revolutionary Fungicide Solution",
    date: "November 15, 2024",
    category: "Product Launch",
    excerpt: "Breaking new ground in fungal disease management with our advanced formula that provides superior crop protection.",
  },
  {
    id: 3,
    title: "Ramcides Awarded Best Agritech Innovation 2024",
    date: "October 22, 2024",
    category: "Award",
    excerpt: "Recognition for our commitment to sustainable agricultural solutions and continuous innovation in crop protection.",
  },
  {
    id: 4,
    title: "Strategic Partnership with AllWin Farming - Enhanced Distribution Network",
    date: "September 30, 2024",
    category: "Partnership",
    excerpt: "Expanding our reach with 'Farming Smiles' initiative to support 5000+ dealers across India.",
  },
];

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    location: "Tamil Nadu",
    crop: "Cotton",
    testimonial: "Ramcides products have transformed my cotton yield. Using their insecticides reduced pest damage by 40% and improved my income significantly.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Priya Sharma",
    location: "Punjab",
    crop: "Wheat & Pulses",
    testimonial: "The quality of Ramcides herbicides is unmatched. My field management is easier and my crops are healthier than ever before.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=400&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Arun Patel",
    location: "Gujarat",
    crop: "Groundnut",
    testimonial: "Ramcides' bio-fertilizers have improved my soil health dramatically. Better microbial activity means better crop productivity.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
  },
];

const celebrations = [
  {
    id: 1,
    title: "50 Years Golden Jubilee Celebration",
    date: "March 2024",
    description: "Celebrating five decades of innovation and trust with our farmers, partners, and employees across India.",
    highlight: true
  },
  {
    id: 2,
    title: "World Environment Day Plantation Drive",
    date: "June 2024",
    description: "10,000 saplings planted across farming communities to promote environmental sustainability and green agriculture."
  },
  {
    id: 3,
    title: "Farmer Appreciation Program",
    date: "December 2024",
    description: "Recognition program honoring 100+ progressive farmers who have adopted sustainable practices and achieved outstanding results."
  },
  {
    id: 4,
    title: "Innovation Summit 2024",
    date: "August 2024",
    description: "Annual gathering of agronomists, researchers, and farming partners to discuss latest trends in crop protection and nutrition."
  }
];

export default function Media() {
  const [activeTab, setActiveTab] = useState("press");

  return (
    <Layout>
      {/* Header - Consistent color and reduced height */}
      <div className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">Media Center</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base">
            Latest news, press releases, customer success stories, and company celebrations from Ramcides CropScience.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-gray-200">
          {[
            { id: "press", label: "Press Releases" },
            { id: "speak", label: "Customer Speak" },
            { id: "celebrations", label: "Celebrations" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 font-semibold text-sm transition-all border-b-2 ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-gray-600 border-transparent hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Press Releases Tab */}
        {activeTab === "press" && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="font-heading font-bold text-2xl text-gray-900 mb-8">Latest Press Releases</h2>
            <div className="space-y-5">
              {pressReleases.map((release, idx) => (
                <motion.div
                  key={release.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-accent/20 text-accent border-0 font-semibold text-xs">
                          {release.category}
                        </Badge>
                        <span className="text-xs text-gray-500 flex items-center gap-1">
                          <Calendar size={12} />
                          {release.date}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                        {release.title}
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        {release.excerpt}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Customer Speak Tab */}
        {activeTab === "speak" && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="font-heading font-bold text-2xl text-gray-900 mb-8">Customer Testimonials</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, idx) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all"
                >
                  <div className="h-40 overflow-hidden bg-gray-100">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex gap-0.5 mb-2 text-accent text-sm">
                      {[...Array(5)].map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className="text-gray-600 text-xs leading-relaxed mb-3 italic">
                      "{testimonial.testimonial}"
                    </p>
                    <div className="border-t border-gray-200 pt-3">
                      <p className="font-semibold text-gray-900 text-xs">{testimonial.name}</p>
                      <p className="text-xs text-gray-500">
                        {testimonial.crop} • {testimonial.location}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Celebrations Tab */}
        {activeTab === "celebrations" && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="font-heading font-bold text-2xl text-gray-900 mb-8">Company Celebrations & Initiatives</h2>
            <div className="space-y-5">
              {celebrations.map((event, idx) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`border rounded-xl p-5 hover:shadow-lg transition-all ${
                    event.highlight
                      ? "bg-gradient-to-r from-accent/10 to-accent/5 border-accent/30"
                      : "bg-white border-gray-200"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2.5 rounded-lg text-lg ${event.highlight ? "bg-accent text-white" : "bg-primary/10 text-primary"}`}>
                      {event.highlight ? "🎉" : "📅"}
                    </div>
                    <div className="flex-grow">
                      <h3 className={`text-lg font-bold mb-1 ${event.highlight ? "text-accent" : "text-gray-900"}`}>
                        {event.title}
                      </h3>
                      <p className="text-xs text-gray-500 font-semibold mb-2">
                        <Calendar size={12} className="inline mr-1" />
                        {event.date}
                      </p>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </Layout>
  );
}
