import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Beaker, Target, Users, Globe, Award, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Research() {
  return (
    <Layout>
      {/* Header - Consistent color and reduced height */}
      <div className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">Research & Development</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base">
            Innovation-driven solutions backed by rigorous scientific research and farmer-focused development.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        {/* RN Centre Info */}
        <section className="mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">RN Centre for Research & Development</h2>
              <p className="text-gray-600 mb-3 leading-relaxed text-sm">
                Established in 2009 in Chennai, our state-of-the-art R&D facility is the backbone of Ramcides' innovation strategy. Approved by DSIR (Department of Scientific and Industrial Research) since 2010.
              </p>
              <p className="text-gray-600 mb-3 leading-relaxed text-sm">
                Our facility features cutting-edge laboratory infrastructure equipped with advanced testing equipment, ensuring every product meets international quality standards before reaching farmers.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                We work hand-in-hand with our Marketing team to understand real-time market dynamics and translate farmer challenges into innovative solutions.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-white font-semibold text-sm h-9">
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
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-5 rounded-xl border border-primary/20">
                <Beaker className="text-primary mb-2" size={24} />
                <p className="font-semibold text-gray-900 text-xs mb-1">Lab Certified</p>
                <p className="text-gray-600 text-xs">DSIR Approved</p>
              </div>
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-5 rounded-xl border border-accent/20">
                <Target className="text-accent mb-2" size={24} />
                <p className="font-semibold text-gray-900 text-xs mb-1">250+ Registrations</p>
                <p className="text-gray-600 text-xs">India & Globally</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 p-5 rounded-xl border border-blue-500/20">
                <Zap className="text-blue-600 mb-2" size={24} />
                <p className="font-semibold text-gray-900 text-xs mb-1">New Products</p>
                <p className="text-gray-600 text-xs">Launched Annually</p>
              </div>
              <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 p-5 rounded-xl border border-green-500/20">
                <Users className="text-green-600 mb-2" size={24} />
                <p className="font-semibold text-gray-900 text-xs mb-1">Expert Team</p>
                <p className="text-gray-600 text-xs">Dedicated Scientists</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* R&D Approach */}
        <section className="mb-12">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-8 text-center">Our R&D Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Target size={28} />,
                title: "Farmer-Centric Innovation",
                desc: "We listen to farmers, understand their challenges, and develop solutions that make a real difference in the field."
              },
              {
                icon: <Beaker size={28} />,
                title: "Rigorous Testing",
                desc: "Intensive lab and field trials ensure every product meets the highest quality and efficacy standards before launch."
              },
              {
                icon: <Globe size={28} />,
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
                className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-all group"
              >
                <div className="text-primary mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="font-bold text-base text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Market Impact */}
        <section>
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-8 text-center">Our Market Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { number: "5000+", label: "Dealers Served", icon: <Users className="text-primary" size={28} /> },
              { number: "18-24", label: "States Covered", icon: <Globe className="text-accent" size={28} /> },
              { number: "86+", label: "International Registrations", icon: <Award className="text-blue-600" size={28} /> },
              { number: "50+", label: "Crop Varieties", icon: <Target className="text-green-600" size={28} /> }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl border border-gray-200 text-center hover:shadow-lg transition-all"
              >
                <div className="flex justify-center mb-3">{item.icon}</div>
                <p className="text-2xl font-heading font-bold text-gray-900 mb-1">{item.number}</p>
                <p className="text-gray-600 text-xs">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
