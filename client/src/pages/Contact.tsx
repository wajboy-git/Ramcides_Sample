import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      {/* Header - Consistent color and reduced height */}
      <div className="bg-primary text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-2">Contact Us</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto text-sm md:text-base">
            Whether you are a farmer, dealer, or potential partner, we're here to help. Reach out to us for any queries.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Contact Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-accent">
              <h3 className="font-heading font-bold text-lg mb-4">Head Office</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-gray-900 mb-1">Address</h5>
                    <p className="text-xs text-gray-600">
                      No. 123, Agribiz Tech Park, <br />
                      Chennai, Tamil Nadu - 600001, India.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-gray-900 mb-1">Phone</h5>
                    <p className="text-xs text-gray-600">+91 44 1234 5678</p>
                    <p className="text-xs text-gray-600">+91 98 7654 3210</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-gray-900 mb-1">Email</h5>
                    <p className="text-xs text-gray-600">info@ramcides.com</p>
                    <p className="text-xs text-gray-600">exports@ramcides.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-gray-900 mb-1">Working Hours</h5>
                    <p className="text-xs text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-100 p-6 rounded-xl">
              <h3 className="font-bold text-lg mb-3">Quick Support</h3>
              <p className="text-xs text-gray-600 mb-4">For general inquiries and immediate assistance, use our contact form or call the helpline.</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 rounded-xl shadow-lg">
            <h3 className="font-heading font-bold text-2xl mb-6">Send us a Message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Full Name</label>
                  <Input placeholder="Your name" className="text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Email Address</label>
                  <Input type="email" placeholder="your@email.com" className="text-sm" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Phone</label>
                  <Input placeholder="+91 90000 00000" className="text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">Inquiry Type</label>
                  <select className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Product Information</option>
                    <option>Dealer Partnership</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-2">Message</label>
                <Textarea placeholder="Your message here..." className="min-h-32 text-sm" />
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-10">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
}
