import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { FileText, TrendingUp, Users, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Corporate() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-emerald-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Corporate Information</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto">
            Governance, financial updates, and corporate structure of Ramcides CropScience Pvt. Ltd.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        
        {/* Company Overview */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-6">Company Profile</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Ramcides CropScience Pvt. Ltd. is a pioneering agricultural inputs company that has served the farming community for over 50 years. Founded in 1974, we have grown from a regional player to a nationally recognized brand with a strong global presence.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                Our core focus is developing and marketing high-quality crop protection and plant nutrition solutions that enhance agricultural productivity while maintaining environmental sustainability.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="text-primary text-xl font-bold">50+</div>
                  <div>
                    <h4 className="font-bold text-gray-900">Years of Service</h4>
                    <p className="text-sm text-gray-600">Trusted by millions of farmers globally</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary text-xl font-bold">60+</div>
                  <div>
                    <h4 className="font-bold text-gray-900">Global Partners</h4>
                    <p className="text-sm text-gray-600">Serving international markets across continents</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-primary text-xl font-bold">5000+</div>
                  <div>
                    <h4 className="font-bold text-gray-900">Dealer Network</h4>
                    <p className="text-sm text-gray-600">Extensive distribution across India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-100 rounded-xl p-8 space-y-6">
              <div className="bg-white rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-2">Registered Office</h4>
                <p className="text-gray-600 text-sm">
                  No. 123, Agribiz Tech Park,<br />
                  Chennai, Tamil Nadu - 600001<br />
                  India
                </p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-2">CIN (Corporate Identification Number)</h4>
                <p className="text-gray-600 text-sm font-mono">U24100TN1974PTC000123</p>
              </div>
              <div className="bg-white rounded-lg p-6">
                <h4 className="font-bold text-gray-900 mb-2">Type of Organization</h4>
                <p className="text-gray-600 text-sm">Private Limited Company</p>
              </div>
            </div>
          </div>
        </section>

        {/* Financial Highlights */}
        <section className="mb-16 bg-gray-50 rounded-xl p-8 md:p-12 border border-gray-200">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-10 flex items-center gap-3">
            <TrendingUp className="text-primary" size={32} />
            Financial Highlights
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Annual Turnover (FY 2023-24)", value: "₹345 Cr", icon: "📊" },
              { label: "Growth YoY", value: "18.5%", icon: "📈" },
              { label: "Export Revenue", value: "₹65 Cr", icon: "🌍" },
              { label: "R&D Investment", value: "₹25 Cr+", icon: "🔬" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-lg p-6 border border-gray-200"
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2">{item.value}</h4>
                <p className="text-sm text-gray-600">{item.label}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 space-y-3">
            <Button className="bg-primary hover:bg-primary/90 text-white">
              <FileText className="mr-2" size={18} />
              Download Annual Report 2023-24
            </Button>
          </div>
        </section>

        {/* Governance & Leadership */}
        <section className="mb-16">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-10 flex items-center gap-3">
            <Users className="text-primary" size={32} />
            Board of Directors
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Mr. Ravi Kumar Sharma", position: "Chairman & Managing Director", specialty: "Agriculture & Business Development" },
              { name: "Ms. Priya Mehta", position: "Director (R&D & Innovation)", specialty: "Research & Product Development" },
              { name: "Mr. Arjun Patel", position: "Director (Finance & Administration)", specialty: "Finance & Operations" },
            ].map((director, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 text-center"
              >
                <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h4 className="font-bold text-lg text-gray-900 mb-1">{director.name}</h4>
                <p className="text-primary font-semibold text-sm mb-2">{director.position}</p>
                <p className="text-gray-600 text-xs">{director.specialty}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Corporate Governance */}
        <section className="bg-white border border-gray-200 rounded-xl p-8 md:p-12">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-10 flex items-center gap-3">
            <Award className="text-primary" size={32} />
            Corporate Governance
          </h2>

          <div className="space-y-6">
            <div>
              <h4 className="font-bold text-lg text-gray-900 mb-3">Company Values</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <Badge className="mt-1">✓</Badge>
                  <span className="text-gray-700"><strong>Scientific Excellence:</strong> Continuous innovation and research-driven solutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <Badge className="mt-1">✓</Badge>
                  <span className="text-gray-700"><strong>Farmer Prosperity:</strong> Empowering agricultural communities with sustainable solutions</span>
                </li>
                <li className="flex items-start gap-3">
                  <Badge className="mt-1">✓</Badge>
                  <span className="text-gray-700"><strong>Environmental Responsibility:</strong> Protecting ecosystems and promoting sustainable farming</span>
                </li>
                <li className="flex items-start gap-3">
                  <Badge className="mt-1">✓</Badge>
                  <span className="text-gray-700"><strong>Integrity & Transparency:</strong> Ethical business practices and transparent operations</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg text-gray-900 mb-3">Compliance & Certifications</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {["ISO 9001:2015", "ISO 14001:2015", "OHSAS 18001", "GLP Certified Labs"].map((cert, idx) => (
                  <div key={idx} className="bg-gray-50 rounded-lg p-4 text-center">
                    <p className="font-semibold text-gray-900">{cert}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
