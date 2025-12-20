import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Download, ExternalLink, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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

const mediaKits = [
  {
    title: "2024 Annual Brand Guide",
    description: "Official brand guidelines, logos, and company information",
    downloadCount: 234,
  },
  {
    title: "Product Photography Pack",
    description: "High-resolution images of all product lines for media use",
    downloadCount: 156,
  },
  {
    title: "Executive Bios & Photos",
    description: "Leadership team biographies and professional photographs",
    downloadCount: 89,
  },
];

export default function Media() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Media Center</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto">
            Latest news, press releases, and media resources from Ramcides CropScience.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        
        {/* Media Kits */}
        <section className="mb-20">
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">Media Kits</h2>
          <p className="text-gray-600 mb-10">Download our official media resources for press and marketing use.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mediaKits.map((kit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                  <Download size={24} className="text-primary group-hover:text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{kit.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{kit.description}</p>
                <Button variant="outline" size="sm" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                  Download
                </Button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Press Releases */}
        <section>
          <h2 className="font-heading font-bold text-3xl text-gray-900 mb-4">Press Releases</h2>
          <p className="text-gray-600 mb-10">Stay updated with our latest announcements and news.</p>
          
          <div className="space-y-6">
            {pressReleases.map((release, idx) => (
              <motion.div
                key={release.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 hover:shadow-lg transition-all group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-3">
                      <Badge className="bg-accent/20 text-accent border-0 font-semibold">
                        {release.category}
                      </Badge>
                      <span className="text-sm text-gray-500 flex items-center gap-1">
                        <Calendar size={14} />
                        {release.date}
                      </span>
                    </div>
                    <h3 className="font-heading font-bold text-xl text-gray-900 mb-2 group-hover:text-primary transition-colors">
                      {release.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {release.excerpt}
                    </p>
                  </div>
                  {release.link && (
                    <div className="md:mt-0 flex-shrink-0">
                      <Button asChild size="sm" className="bg-primary hover:bg-primary/90 text-white">
                        <a href={release.link}>
                          Read More
                          <ExternalLink className="ml-2" size={14} />
                        </a>
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact for Media */}
        <section className="mt-20 bg-gray-50 rounded-xl p-8 md:p-12 border border-gray-200">
          <h3 className="font-heading font-bold text-2xl text-gray-900 mb-4">Press Inquiries</h3>
          <p className="text-gray-600 mb-6">
            For media inquiries, interview requests, or additional information, please contact our PR team.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Email</h4>
              <a href="mailto:media@ramcides.com" className="text-primary hover:underline">
                media@ramcides.com
              </a>
            </div>
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Phone</h4>
              <a href="tel:+914412345678" className="text-primary hover:underline">
                +91 44 1234 5678 (Ext. 202)
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
