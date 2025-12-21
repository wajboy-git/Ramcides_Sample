import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { FileText, TrendingUp, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Corporate() {
  return (
    <Layout>
      {/* Header - Consistent color and reduced height */}
      <div className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">Corporate Information</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base">
            Governance, financial updates, and corporate structure of Ramcides CropScience Pvt. Ltd.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        
        {/* Company Overview */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">Company Profile</h2>
              <p className="text-gray-700 leading-relaxed mb-3 text-sm">
                Ramcides CropScience Pvt. Ltd. is a pioneering agricultural inputs company that has served the farming community for over 50 years. Founded in 1974, we have grown from a regional player to a nationally recognized brand with a strong global presence.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4 text-sm">
                Our core focus is developing and marketing high-quality crop protection and plant nutrition solutions that enhance agricultural productivity while maintaining environmental sustainability.
              </p>
              
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="text-primary text-lg font-bold">50+</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Years of Service</h4>
                    <p className="text-xs text-gray-600">Trusted by millions of farmers globally</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary text-lg font-bold">60+</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Global Partners</h4>
                    <p className="text-xs text-gray-600">Serving international markets across continents</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary text-lg font-bold">5000+</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Dealer Network</h4>
                    <p className="text-xs text-gray-600">Extensive distribution across India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-xl p-6 space-y-4">
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-gray-900 mb-2 text-sm">Registered Office</h4>
                <p className="text-gray-600 text-xs">
                  No. 123, Agribiz Tech Park,<br />
                  Chennai, Tamil Nadu - 600001<br />
                  India
                </p>
              </div>
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-gray-900 mb-2 text-sm">CIN</h4>
                <p className="text-gray-600 text-xs font-mono">U24100TN1974PTC000123</p>
              </div>
              <div className="bg-white rounded-lg p-5">
                <h4 className="font-bold text-gray-900 mb-2 text-sm">Organization Type</h4>
                <p className="text-gray-600 text-xs">Private Limited Company</p>
              </div>
            </div>
          </div>
        </section>

        {/* Board & Governance */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-6">Board & Governance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { role: "Chairman & MD", name: "Appointed Board Member", icon: Users },
              { role: "Director - Operations", name: "Appointed Board Member", icon: TrendingUp },
              { role: "Director - R&D", name: "Appointed Board Member", icon: FileText },
              { role: "Independent Director", name: "Appointed Board Member", icon: Award }
            ].map((member, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <member.icon className="text-primary" size={24} />
                </div>
                <p className="font-bold text-sm text-gray-900 mb-1">{member.role}</p>
                <p className="text-xs text-gray-500">{member.name}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Financial Highlights */}
        <section className="bg-gray-50 -mx-4 md:-mx-6 px-4 md:px-6 py-12 rounded-xl">
          <div className="container mx-auto">
            <h2 className="font-heading font-bold text-3xl text-gray-900 mb-8 text-center">Financial Highlights (2023-24)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: "Operating Revenue", value: "₹250 Cr", icon: "📊" },
                { label: "EBITDA Growth", value: "+28.6%", icon: "📈" },
                { label: "Market Cap", value: "₹500+ Cr", icon: "💰" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-xl border border-gray-200 text-center">
                  <p className="text-2xl mb-2">{item.icon}</p>
                  <p className="text-xs text-gray-500 mb-1">{item.label}</p>
                  <p className="font-bold text-xl text-primary">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
