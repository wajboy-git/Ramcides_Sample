import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Beaker, Target, Users, Globe, Award, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Research() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-primary/80 text-white py-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Research & Development</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-lg">
            Innovation-driven solutions backed by rigorous scientific research and farmer-focused development.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* RN Centre Info */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-6">RN Centre for Research & Development</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Established in 2009 in Chennai, our state-of-the-art R&D facility is the backbone of Ramcides' innovation strategy. Approved by DSIR (Department of Scientific and Industrial Research) since 2010.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our facility features cutting-edge laboratory infrastructure equipped with advanced testing equipment, ensuring every product meets international quality standards before reaching farmers.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We work hand-in-hand with our Marketing team to understand real-time market dynamics and translate farmer challenges into innovative solutions.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
                Contact Our R&D Team
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-xl border border-primary/20">
                <Beaker className="text-primary mb-3" size={28} />
                <p className="font-semibold text-gray-900 text-sm mb-1">Lab Certified</p>
                <p className="text-gray-600 text-xs">DSIR Approved</p>
              </div>
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-6 rounded-xl border border-accent/20">
                <Target className="text-accent mb-3" size={28} />
                <p className="font-semibold text-gray-900 text-sm mb-1">250+ Registrations</p>
                <p className="text-gray-600 text-xs">India & Globally</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 p-6 rounded-xl border border-blue-500/20">
                <Zap className="text-blue-600 mb-3" size={28} />
                <p className="font-semibold text-gray-900 text-sm mb-1">New Products</p>
                <p className="text-gray-600 text-xs">Launched Annually</p>
              </div>
              <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 p-6 rounded-xl border border-green-500/20">
                <Users className="text-green-600 mb-3" size={28} />
                <p className="font-semibold text-gray-900 text-sm mb-1">Expert Team</p>
                <p className="text-gray-600 text-xs">Dedicated Scientists</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* R&D Approach */}
        <section className="mb-20">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-12 text-center">Our R&D Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Target size={32} />,
                title: "Farmer-Centric Innovation",
                desc: "We listen to farmers, understand their challenges, and develop solutions that make a real difference in the field."
              },
              {
                icon: <Beaker size={32} />,
                title: "Rigorous Testing",
                desc: "Intensive lab and field trials ensure every product meets the highest quality and efficacy standards before launch."
              },
              {
                icon: <Globe size={32} />,
                title: "Global Standards",
                desc: "Backed by SDS Biotech K.K. (Japan), we integrate international best practices with local market knowledge."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:shadow-lg transition-all group"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Product Portfolio */}
        <section className="mb-20 bg-gray-50 -mx-4 md:-mx-6 px-4 md:px-6 py-16">
          <div className="container mx-auto">
            <h2 className="font-heading font-bold text-3xl text-gray-900 mb-12 text-center">Patented Product Portfolio</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl border border-gray-200"
              >
                <h3 className="font-bold text-xl text-gray-900 mb-4">ALLWIN Brand</h3>
                <p className="text-gray-600 mb-4">
                  Our flagship plant health and nutrition brand featuring patented bio-stimulants and micronutrients. ALLWIN Top Plus is specially endorsed by Ghana Cocoa Board for premium cocoa cultivation.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Bio-stimulants", "Micronutrients", "Plant Nutrition"].map((tag, i) => (
                    <span key={i} className="bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl border border-gray-200"
              >
                <h3 className="font-bold text-xl text-gray-900 mb-4">Plant Protection Range</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive line of herbicides, fungicides, and insecticides developed through intensive field trials. Each product is optimized for specific crop and pest management needs.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Insecticides", "Herbicides", "Fungicides"].map((tag, i) => (
                    <span key={i} className="bg-accent/10 text-accent text-xs font-semibold px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Market Impact */}
        <section>
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-12 text-center">Our Market Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: "5000+", label: "Dealers Served", icon: <Users className="text-primary" size={32} /> },
              { number: "18-24", label: "States Covered", icon: <Globe className="text-accent" size={32} /> },
              { number: "86+", label: "International Registrations", icon: <Award className="text-blue-600" size={32} /> },
              { number: "50+", label: "Crop Varieties", icon: <Target className="text-green-600" size={32} /> }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-all"
              >
                <div className="flex justify-center mb-4">{item.icon}</div>
                <p className="text-3xl font-heading font-bold text-gray-900 mb-2">{item.number}</p>
                <p className="text-gray-600 text-sm">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
