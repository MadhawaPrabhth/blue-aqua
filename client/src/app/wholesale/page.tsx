"use client";

import React from "react";
import { CheckCircle2, Info, Building2, Package, TrendingUp } from "lucide-react";

const WholesalePage = () => {
  return (
    <main className="pt-24 min-h-screen pb-24">
      {/* Header */}
      <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-cyan-900 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
            <span className="px-5 py-2 bg-white/10 backdrop-blur-md rounded-full text-blue-200 text-sm font-bold uppercase tracking-widest mb-6 inline-block">Wholesale Partnership</span>
            <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-8">Supply Your Business with the Best</h1>
            <p className="text-blue-100 text-xl max-w-2xl mx-auto mb-12">
              Join 200+ aquarium shops and distributors who trust Blue Aqua for their bulk livestock and supply needs.
            </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <TrendingUp />, title: "Competitive Pricing", desc: "Unlock exclusive wholesale rates that protect your margins and help your business grow." },
              { icon: <CheckCircle2 />, title: "Quality Control", desc: "Every bulk order is inspected by our senior breeders before being carefully packed for shipping." },
              { icon: <Package />, title: "Reliable Supply", desc: "Consistent availability of popular and rare species throughout the year." }
            ].map((benefit, idx) => (
              <div key={idx} className="bg-slate-50 p-10 rounded-[40px] border border-gray-100 shadow-sm hover:shadow-xl transition-all">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-600/30">
                  {React.cloneElement(benefit.icon as React.ReactElement, { size: 28 })}
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed text-lg">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[60px] shadow-2xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row shadow-blue-900/10">
          <div className="lg:w-2/5 bg-blue-50 p-12 md:p-16 flex flex-col justify-between">
            <div>
              <Building2 className="text-blue-600 mb-8" size={64} />
              <h3 className="text-4xl font-extrabold text-blue-900 mb-8 leading-tight">Apply for Wholesale Account</h3>
              <p className="text-gray-600 text-lg mb-12">
                Fill out the application form and our wholesale department will get back to you within 24-48 business hours with our pricing catalog.
              </p>
              
              <ul className="space-y-6">
                 {[
                   "Access to bulk inventory levels",
                   "Flexible payment terms",
                   "Priority shipping status",
                   "Dedicated account manager"
                 ].map(text => (
                   <li key={text} className="flex items-center gap-4 text-blue-900 font-bold">
                     <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="text-white" size={14} />
                     </div>
                     {text}
                   </li>
                 ))}
              </ul>
            </div>
            
            <div className="mt-16 p-8 bg-white/50 backdrop-blur-md rounded-[32px] border border-blue-100/50 flex items-start gap-4">
              <Info className="text-blue-600 flex-shrink-0 mt-1" />
              <p className="text-sm text-blue-900/70 font-medium">Minimum order quantities (MOQ) apply for wholesale pricing. Generally $500 for first order.</p>
            </div>
          </div>
          
          <div className="lg:w-3/5 p-12 md:p-20">
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input type="text" className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl" placeholder="John Doe" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Business Name</label>
                  <input type="text" className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl" placeholder="Aqua Mart LLC" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input type="tel" className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl" placeholder="+1 (555) 000-0000" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                  <input type="email" className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl" placeholder="orders@aquamart.com" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 ml-1">Required Species / Products</label>
                <input type="text" className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl" placeholder="e.g. 500 Gold Body Koi Guppies, Neon Tetras" />
              </div>
              <div className="space-y-3">
                  <label className="text-sm font-bold text-gray-700 ml-1">Estimate Monthly Quantity</label>
                  <select className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl appearance-none cursor-pointer">
                    <option>Less than 100 units</option>
                    <option>100 - 500 units</option>
                    <option>500 - 2,000 units</option>
                    <option>2,000+ units</option>
                  </select>
                </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-gray-700 ml-1">Additional Message</label>
                <textarea rows={4} className="w-full px-8 py-5 bg-slate-50 border-none rounded-3xl resize-none" placeholder="Special requirements, shipping questions, etc."></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full py-6 bg-blue-600 hover:bg-blue-700 text-white rounded-3xl font-black text-xl shadow-2xl shadow-blue-600/30 transition-all transform hover:scale-[1.02]"
              >
                Submit Wholesale Application
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default WholesalePage;
