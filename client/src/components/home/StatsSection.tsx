import { motion } from "framer-motion";
import { Users, FlaskConical, Award, Globe, Leaf } from "lucide-react";

const stats = [
  { 
    id: 1, 
    label: "Years of Legacy", 
    value: "50+", 
    icon: Leaf,
    color: "text-emerald-600"
  },
  { 
    id: 2, 
    label: "Global Partners", 
    value: "60+", 
    icon: Users,
    color: "text-blue-600"
  },
  { 
    id: 3, 
    label: "Dealers Network", 
    value: "5000+", 
    icon: Globe,
    color: "text-amber-600"
  },
  { 
    id: 4, 
    label: "Registered Brands", 
    value: "70+", 
    icon: Award,
    color: "text-purple-600"
  },
  { 
    id: 5, 
    label: "Patents Granted", 
    value: "5", 
    icon: FlaskConical,
    color: "text-red-600"
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-gray-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">
            A Legacy of <span className="text-accent font-display italic">Growth</span>
          </h2>
          <div className="h-1 w-20 bg-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center text-center p-4 group hover:bg-white hover:shadow-lg hover:shadow-gray-200/50 rounded-xl transition-all duration-300 border border-transparent hover:border-gray-100"
            >
              <div className={`mb-4 p-4 rounded-full bg-white shadow-sm group-hover:bg-gray-50 transition-colors ${stat.color}`}>
                <stat.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading font-bold text-4xl text-gray-800 mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
