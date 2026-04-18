"use client";

import React from "react";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";

const ContactPage = () => {
  return (
    <main className="pt-24 min-h-screen">
      <section className="py-20 bg-blue-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions or want to place an order? Get in touch with us using the form below or our direct contact details.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3 space-y-8">
              <div className="p-10 bg-blue-50 rounded-[40px] border border-blue-100 shadow-sm relative overflow-hidden group">
                <div className="absolute -right-8 -bottom-8 text-blue-100 group-hover:scale-110 transition-transform">
                  <MessageSquare size={160} />
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-8 relative z-10">Direct Reach</h3>
                <div className="space-y-8 relative z-10">
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">Call Us</p>
                      <p className="text-xl font-bold text-blue-900">+1 (234) 567-890</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">Email Us</p>
                      <p className="text-xl font-bold text-blue-900">info@blueaquafarm.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-1">Location</p>
                      <p className="text-xl font-bold text-blue-900">Aqua Valley, 56789</p>
                    </div>
                  </div>
                </div>
                
                <button className="w-full mt-12 py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold transition-all shadow-lg flex items-center justify-center gap-3">
                  <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                  Chat on WhatsApp
                </button>
              </div>
            </div>

            <div className="lg:w-2/3">
              <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl shadow-blue-900/5 border border-gray-50">
                <h3 className="text-3xl font-bold text-blue-900 mb-8">Send an Inquiry</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-sm font-bold text-gray-700 ml-1">Your Name</label>
                       <input type="text" placeholder="John Doe" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                       <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Subject</label>
                    <input type="text" placeholder="Retail Inquiry / Fish Food Support" className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">Message</label>
                    <textarea rows={6} placeholder="Tell us what you are looking for..." className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all resize-none"></textarea>
                  </div>
                  
                  <button type="submit" className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg transition-all shadow-xl shadow-blue-600/20 flex items-center gap-3 group">
                    Send Message
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[500px] w-full bg-slate-200 relative grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="text-center p-8 bg-white/80 backdrop-blur-md rounded-3xl shadow-xl">
              <MapPin className="text-blue-600 mx-auto mb-4" size={48} />
              <p className="text-blue-900 font-bold text-xl">Interactive Map Coming Soon</p>
              <p className="text-gray-500">Visit us at Blue Aqua Farm Road, Aqua Valley</p>
           </div>
        </div>
        <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" alt="Map" />
      </section>
    </main>
  );
};

export default ContactPage;
