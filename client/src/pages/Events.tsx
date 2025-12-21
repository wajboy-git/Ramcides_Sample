import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Globe, Award, TrendingUp, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Events() {
  return (
    <Layout>
      {/* Header - Consistent color and reduced height */}
      <div className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">CAC 2026 - Shanghai</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base">
            Join us at the world's largest agrochemical and crop protection exhibition.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-8 mb-8 border border-gray-200"
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">Event Overview</h2>
              
              <p className="text-gray-700 leading-relaxed mb-4 text-sm">
                Ramcides CropScience is proud to participate in the prestigious China Agricultural Chemicals Exhibition (CAC 2026), one of the world's largest agricultural chemical shows. This is a landmark opportunity for us to showcase our innovative crop protection solutions to the global agricultural community.
              </p>

              <div className="bg-blue-50 border-l-4 border-primary rounded-lg p-5 mb-6">
                <h3 className="font-bold text-gray-900 mb-3 text-sm">Why CAC 2026?</h3>
                <ul className="space-y-2 text-gray-700 text-xs">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-primary mt-0.5 shrink-0" size={16} />
                    <span>Gateway to Asian agricultural markets with 90,000+ industry professionals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-primary mt-0.5 shrink-0" size={16} />
                    <span>Network with global leaders and emerging agritech innovators</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-primary mt-0.5 shrink-0" size={16} />
                    <span>Showcase our 50-year legacy and cutting-edge R&D achievements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="text-primary mt-0.5 shrink-0" size={16} />
                    <span>Explore distribution partnerships and market expansion opportunities</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-bold text-lg text-gray-900 mb-4">Event Logistics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Calendar className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 mb-0.5">Dates</h4>
                    <p className="text-xs text-gray-600">March 17-19, 2026</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <MapPin className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 mb-0.5">Location</h4>
                    <p className="text-xs text-gray-600">National Exhibition Center, Shanghai, China</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Users className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 mb-0.5">Exhibitors</h4>
                    <p className="text-xs text-gray-600">2,200+ from 35+ countries</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                  <Globe className="text-primary shrink-0 mt-0.5" size={20} />
                  <div>
                    <h4 className="font-semibold text-xs text-gray-900 mb-0.5">Exhibition Area</h4>
                    <p className="text-xs text-gray-600">160,000 m² dedicated space</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Focus Areas */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-8 border border-gray-200"
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">What We'll Showcase</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Insecticide innovations",
                  "Herbicide solutions",
                  "Fungicide products",
                  "Bio-stimulants & nutrition",
                  "50 Years Golden Jubilee",
                  "R&D achievements"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-primary/5 rounded-lg">
                    <Award className="text-primary shrink-0" size={18} />
                    <p className="text-gray-700 text-xs font-medium">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-accent/10 to-accent/5 border-2 border-accent p-6 rounded-xl text-center">
              <p className="text-accent font-bold text-xs mb-2 uppercase tracking-wider">Mark Your Calendar</p>
              <h3 className="text-3xl font-bold text-gray-900 mb-1">March 17-19</h3>
              <p className="text-gray-600 text-xs mb-4">Shanghai, China</p>
              <Button className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-sm h-9">
                Register Now
              </Button>
            </div>

            <div className="bg-white border border-gray-200 p-6 rounded-xl">
              <h4 className="font-bold text-gray-900 text-sm mb-4">Exhibition Facts</h4>
              <div className="space-y-3">
                {[
                  { icon: Users, label: "2,200+ exhibitors", value: "global" },
                  { icon: Globe, label: "35+ countries", value: "represented" },
                  { icon: TrendingUp, label: "90,000+ visitors", value: "expected" },
                  { icon: Award, label: "160,000 m²", value: "space" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <item.icon className="text-primary" size={14} />
                    </div>
                    <p className="text-gray-700 text-xs font-medium">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl">
              <h4 className="font-bold text-gray-900 text-sm mb-3">Co-located Events</h4>
              <ul className="text-xs text-gray-700 space-y-2">
                <li>• Fertilizer Exhibition</li>
                <li>• AgTech Showcase</li>
                <li>• Industry Forums</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
