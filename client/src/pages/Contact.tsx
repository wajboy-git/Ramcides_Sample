import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      {/* Header */}
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Contact Us</h1>
          <p className="text-emerald-100 max-w-2xl mx-auto">
            Whether you are a farmer, dealer, or potential partner, we're here to help. Reach out to us for any queries.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-accent">
              <h3 className="font-heading font-bold text-xl mb-6">Head Office</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-gray-900">Address</h5>
                    <p className="text-sm text-gray-600">
                      No. 123, Agribiz Tech Park, <br />
                      Chennai, Tamil Nadu - 600001, India.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-gray-900">Phone</h5>
                    <p className="text-sm text-gray-600">+91 44 1234 5678</p>
                    <p className="text-sm text-gray-600">+91 98 7654 3210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-gray-900">Email</h5>
                    <p className="text-sm text-gray-600">info@ramcides.com</p>
                    <p className="text-sm text-gray-600">exports@ramcides.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center shrink-0 text-primary">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-gray-900">Working Hours</h5>
                    <p className="text-sm text-gray-600">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-100 p-8 rounded-xl">
               <h3 className="font-heading font-bold text-lg mb-4">Dealer Network</h3>
               <p className="text-sm text-gray-600 mb-4">Find your nearest authorized Ramcides dealer for authentic products.</p>
               <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">Locate Dealer</Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-xl shadow-lg border border-gray-100">
            <h2 className="font-heading font-bold text-2xl mb-2">Send us a Message</h2>
            <p className="text-gray-500 mb-8">Fill out the form below and our team will get back to you shortly.</p>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                  <Input id="email" type="email" placeholder="john@example.com" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                  <Input id="phone" placeholder="+91 98765 43210" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                  <Input id="subject" placeholder="Inquiry about..." />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px]" />
              </div>

              <Button type="submit" size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90 text-white font-bold px-8">
                Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-12 h-80 bg-gray-200 rounded-xl overflow-hidden relative">
           <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
             <p className="text-gray-500 font-medium flex items-center gap-2">
               <MapPin className="text-primary" />
               Google Map Integration (Interactive Map)
             </p>
           </div>
        </div>
      </div>
    </Layout>
  );
}
