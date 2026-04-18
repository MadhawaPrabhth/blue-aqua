"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Award, Zap, Heart } from "lucide-react";

const AboutPage = () => {
  return (
    <main className="pt-24 min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-blue-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1524704659695-9f7237997cd3?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Our Story: Breeding Excellence
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-blue-100 max-w-2xl mx-auto"
          >
            Dedicated to the art and science of aquarium fish farming since 2014.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-blue-900 mb-6">A Passion for Aquatic Life</h2>
              <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
                <p>
                  Blue Aqua Fish Farm started as a small family hobby that blossomed into one of the region's most respected ornamental fish breeding facilities. Our journey began with a single pair of Betta fish and a dream to bring high-quality aquatic life to every home.
                </p>
                <p>
                  Today, we operate a state-of-the-art facility spanning multiple acres, housing thousands of fish across dozens of species. We specialize in Guppies, Bettas, Neon Tetras, and rare exotic varieties.
                </p>
                <p>
                  Our commitment to quality is unwavering. Every fish raised at Blue Aqua is subject to strict health protocols, ensuring that when they reach our customers, they are vibrant, active, and healthy.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-6 mt-12">
                <div className="p-6 bg-slate-50 rounded-2xl border border-gray-100">
                  <h4 className="text-3xl font-bold text-blue-600 mb-1">500k+</h4>
                  <p className="text-gray-500 font-medium">Fish Raised Yearly</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl border border-gray-100">
                  <h4 className="text-3xl font-bold text-blue-600 mb-1">200+</h4>
                  <p className="text-gray-500 font-medium">Wholesale Partners</p>
                </div>
              </div>
            </div>
            <div className="lg:w-1/2 relative">
               <div className="grid grid-cols-2 gap-4">
                  <img src="https://images.unsplash.com/photo-1544465224-00e964f4f392?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg mt-8" alt="Fish" />
                  <img src="https://images.unsplash.com/photo-1520038410233-7141f71dfbc9?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-lg mb-8" alt="Farm" />
               </div>
               <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-50 rounded-full blur-3xl scale-125 opacity-50" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-[40px] shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                <Zap size={32} />
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-6">Our Mission</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To provide the global aquarium community with the healthiest, most vibrant, and ethically raised ornamental fish while pioneering sustainable farming practices in aquaculture.
              </p>
            </div>
            <div className="bg-white p-12 rounded-[40px] shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-cyan-100 text-cyan-600 rounded-2xl flex items-center justify-center mb-8">
                <Award size={32} />
              </div>
              <h3 className="text-3xl font-bold text-blue-900 mb-6">Our Vision</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                To become the preferred global partner for Both wholesale businesses and retail hobbyists by delivering excellence in every drop of water and every fish we ship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-16">Our Core Values</h2>
          <div className="space-y-12">
            {[
              { icon: <Heart className="text-red-500" />, title: "Animal Welfare", desc: "The health and happiness of our fish is our top priority." },
              { icon: <CheckCircle2 className="text-green-500" />, title: "Quality Commitment", desc: "Zero compromise on the health and beauty of our species." },
              { icon: <Zap className="text-yellow-500" />, title: "Innovation", desc: "Constantly improving our breeding and logistics technology." }
            ].map((value, idx) => (
              <div key={idx} className="flex items-start text-left gap-6 group">
                <div className="flex-shrink-0 w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                  {React.cloneElement(value.icon as React.ReactElement, { size: 32 })}
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-blue-900 mb-2">{value.title}</h4>
                  <p className="text-gray-600 text-lg">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
