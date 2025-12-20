import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Leaf, Droplets, Users, Shield, Zap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Sustainability() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Sustainability & Innovation</h1>
          <p className="text-green-100 max-w-2xl mx-auto text-lg">
            Committed to environmental protection, food security, and sustainable agriculture for a better tomorrow.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Vision Statement */}
        <section className="mb-20 bg-gradient-to-r from-green-50 to-green-100/50 p-12 rounded-2xl border border-green-200">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-heading font-bold text-3xl text-green-900 mb-4">Our Vision</h2>
            <p className="text-lg text-green-800 italic leading-relaxed max-w-3xl mx-auto">
              "To grow as a complete Agro solutions company by providing scientific Solutions and Services driven by latest technology and robust systems, which are sustainable and environmentally safe."
            </p>
          </motion.div>
        </section>

        {/* Core Principles */}
        <section className="mb-20">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-12 text-center">Core Sustainability Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Leaf size={32} />,
                color: "text-green-600",
                title: "Environmental Protection",
                desc: "Committed to developing eco-friendly products that protect both crops and the ecosystem."
              },
              {
                icon: <Users size={32} />,
                color: "text-blue-600",
                title: "Farmer Welfare",
                desc: "Supporting farmer prosperity through education, affordable solutions, and sustainable practices."
              },
              {
                icon: <Droplets size={32} />,
                color: "text-cyan-600",
                title: "Resource Conservation",
                desc: "Optimizing water and soil usage through science-backed sustainable agriculture methods."
              },
              {
                icon: <Shield size={32} />,
                color: "text-indigo-600",
                title: "Employee Safety",
                desc: "Maintaining highest safety standards for our workforce and manufacturing operations."
              },
              {
                icon: <Zap size={32} />,
                color: "text-yellow-600",
                title: "Productivity Enhancement",
                desc: "Enabling farmers to produce more from existing land through advanced technology."
              },
              {
                icon: <Award size={32} />,
                color: "text-accent",
                title: "Food Security",
                desc: "Contributing to national and global food security missions with innovative solutions."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
              >
                <div className={`${item.color} mb-4`}>{item.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Farmer-Centric Approach */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-6">Farmer-Centric Approach</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                We believe sustainable agriculture starts with understanding farmer needs. Our continuous customer contact programs map changing challenges and opportunities across all regions.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Through the <span className="font-semibold text-primary">Idemitsu Agri Club</span>, we provide education on good agricultural practices, helping farmers adopt sustainable methods while improving yields.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our focus on bringing affordable new molecules and bio-stimulants means farmers can access cutting-edge solutions without compromising profitability or environmental health.
              </p>
              <Button className="bg-green-700 hover:bg-green-800 text-white font-semibold">
                Join Idemitsu Agri Club
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              {[
                "Customer Contact Programs & Field Visits",
                "Education Initiatives on GAP",
                "Affordable Innovative Solutions",
                "Bio-stimulant Product Focus",
                "Regional Adaptation Strategies",
                "Farmer Prosperity Initiatives"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-green-50 p-4 rounded-lg border border-green-200">
                  <Leaf className="text-green-600 shrink-0 mt-0.5" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Global Bio-stimulant Focus */}
        <section className="mb-20 bg-gradient-to-br from-blue-50 to-cyan-50 -mx-4 md:-mx-6 px-4 md:px-6 py-16 rounded-2xl">
          <div className="container mx-auto">
            <h2 className="font-heading font-bold text-3xl text-blue-900 mb-12 text-center">Global Bio-stimulant Focus</h2>
            <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto text-lg">
              Our commitment to sustainable crop nutrition has positioned us as leaders in the bio-stimulant market. Products under the ALLWIN brand are gaining worldwide acceptance as environmentally safe alternatives to conventional chemical solutions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { number: "50+", desc: "Countries with presence" },
                { number: "100%", desc: "Eco-safe formulations" },
                { number: "25+", desc: "Years of expertise" }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white p-8 rounded-xl text-center border border-blue-200">
                  <p className="text-4xl font-bold text-blue-600 mb-2">{stat.number}</p>
                  <p className="text-gray-600">{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Strategic Partnerships */}
        <section>
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-12 text-center">Strategic Partnerships</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: "Idemitsu Kosan Group",
                desc: "Our parent company bringing Japanese technology and R&D excellence to global agricultural solutions."
              },
              {
                title: "SDS Biotech K.K.",
                desc: "Partner manufacturer leveraging international best practices for product development and quality assurance."
              },
              {
                title: "Co-marketing Partners",
                desc: "Strategic collaborations with industry leaders like Syngenta and PI Industries for innovation."
              },
              {
                title: "International Distribution",
                desc: "Network of overseas partners enabling sustainable crop solutions to reach farmers across continents."
              }
            ].map((partner, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all"
              >
                <h3 className="font-bold text-lg text-gray-900 mb-3">{partner.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{partner.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
