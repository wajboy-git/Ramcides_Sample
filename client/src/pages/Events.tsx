import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Globe, ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Events() {
  return (
    <Layout>
      {/* CAC 2026 Banner */}
      <div className="bg-gradient-to-r from-accent via-yellow-500 to-amber-600 text-white relative overflow-hidden py-20">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge className="mb-4 bg-white/20 text-white border-white/30 text-sm py-2 px-4">
            MAJOR EXHIBITION
          </Badge>
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-4">
            CAC 2026
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            China Agricultural Chemicals Exhibition
          </p>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-8 text-lg font-semibold">
            <div className="flex items-center gap-2">
              <MapPin size={24} />
              <span>Shanghai, China</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={24} />
              <span>March 18-20, 2026</span>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Overview */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-xl shadow-lg p-8 md:p-10 mb-8"
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-6">Event Overview</h2>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Ramcides CropScience is proud to participate in the prestigious China Agricultural Chemicals Exhibition (CAC 2026), one of Asia's largest agricultural chemical shows. This is a landmark opportunity for us to showcase our innovative crop protection solutions to the global agricultural community and forge strategic partnerships with key stakeholders.
              </p>

              <div className="bg-blue-50 border-l-4 border-primary rounded-lg p-6 mb-8">
                <h3 className="font-bold text-gray-900 mb-3">Why CAC 2026?</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 shrink-0" size={20} />
                    <span>Gateway to Asian agricultural markets with 50,000+ industry professionals</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 shrink-0" size={20} />
                    <span>Network with global leaders and emerging agritech innovators</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 shrink-0" size={20} />
                    <span>Showcase our 50-year legacy and cutting-edge R&D achievements</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="text-primary mt-1 shrink-0" size={20} />
                    <span>Explore distribution partnerships and market expansion opportunities</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-heading font-bold text-2xl text-gray-900 mb-4">What We'll Showcase</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  { icon: "🧪", title: "Innovative Formulations", desc: "Our latest crop protection breakthroughs" },
                  { icon: "🌱", title: "Sustainability Solutions", desc: "Eco-friendly farming practices" },
                  { icon: "🔬", title: "R&D Excellence", desc: "5 patents and cutting-edge research" },
                  { icon: "🤝", title: "Partnership Opportunities", desc: "Global distribution and collaboration" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-3xl mb-2">{item.icon}</div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="font-heading font-bold text-2xl text-gray-900 mb-4">Exhibition Details</h3>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-2">Booth Location</h4>
                  <p className="text-gray-700">Hall A, Booth A-247 | Premium Exhibition Space</p>
                </div>
                <div className="border border-gray-200 rounded-lg p-6">
                  <h4 className="font-bold text-gray-900 mb-2">Exhibition Dates & Hours</h4>
                  <p className="text-gray-700">
                    March 18-20, 2026 | 09:00 AM - 06:00 PM IST<br />
                    <span className="text-sm text-gray-600 mt-2">Shanghai New International Expo Centre</span>
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Schedule */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-8 md:p-10"
            >
              <h2 className="font-heading font-bold text-3xl text-gray-900 mb-6">Event Schedule</h2>
              
              <div className="space-y-6">
                {[
                  { day: "Day 1", date: "March 18, 2026", events: ["Exhibition Opening", "Welcome Reception", "Booth Inauguration"] },
                  { day: "Day 2", date: "March 19, 2026", events: ["Expert Panel Discussions", "Product Demonstrations", "B2B Meetings", "Networking Dinner"] },
                  { day: "Day 3", date: "March 20, 2026", events: ["Final Day Showcase", "Partner Announcements", "Exhibition Closing"] },
                ].map((schedule, idx) => (
                  <div key={idx} className="border-l-4 border-primary pl-6 pb-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-bold text-xl text-gray-900">{schedule.day}</h4>
                        <p className="text-sm text-gray-600 flex items-center gap-2">
                          <Calendar size={16} />
                          {schedule.date}
                        </p>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-2">
                      {schedule.events.map((event, i) => (
                        <li key={i} className="text-gray-700 flex items-center gap-2">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          {event}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Quick Facts */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl shadow-lg p-6 mb-6 sticky top-24"
            >
              <h3 className="font-heading font-bold text-xl text-gray-900 mb-6">Quick Facts</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Globe className="text-primary" size={20} />
                    <h4 className="font-semibold text-gray-900">Global Reach</h4>
                  </div>
                  <p className="text-sm text-gray-600">50,000+ industry professionals from 80+ countries</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="text-accent" size={20} />
                    <h4 className="font-semibold text-gray-900">Expected Visitors</h4>
                  </div>
                  <p className="text-sm text-gray-600">15,000+ unique visitors over 3 days</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="text-primary" size={20} />
                    <h4 className="font-semibold text-gray-900">Venue</h4>
                  </div>
                  <p className="text-sm text-gray-600">Shanghai New International Expo Centre, China</p>
                </div>
              </div>

              <div className="bg-primary/10 rounded-lg p-4 mt-6">
                <p className="text-sm text-primary font-semibold">
                  📍 Visit Booth A-247 to meet our team and learn about our innovative solutions!
                </p>
              </div>
            </motion.div>

            {/* Contact CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-primary to-emerald-700 rounded-xl shadow-lg p-6 text-white"
            >
              <h3 className="font-bold text-lg mb-4">Interested in Meeting Us?</h3>
              <p className="text-sm text-emerald-100 mb-6">
                Schedule a meeting with our team at CAC 2026. Book your slot now!
              </p>
              <Button className="w-full bg-white text-primary hover:bg-gray-100 font-bold">
                Schedule Meeting
                <ArrowRight className="ml-2" size={16} />
              </Button>
              
              <div className="mt-6 pt-6 border-t border-white/20 space-y-2">
                <h4 className="text-sm font-semibold">Contact Info:</h4>
                <p className="text-xs text-emerald-100">
                  <strong>Email:</strong> events@ramcides.com
                </p>
                <p className="text-xs text-emerald-100">
                  <strong>Phone:</strong> +91 44 1234 5678 (Ext. 105)
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
