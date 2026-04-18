"use client";

import React from "react";
import { motion } from "framer-motion";
import { Badge } from "lucide-react";

const fishCategories = [
  {
    id: "guppy",
    name: "Guppy Varieties",
    description: "Premium guppy varieties with vibrant colors and unique tail shapes.",
    image: "/images/guppy.png",
    varieties: ["Golden Body Koi"],
    badges: ["Wholesale", "Retail"]
  },
  {
    id: "betta",
    name: "Betta Fish Varieties",
    description: "Elegant and aggressive Betta varieties known for their stunning finnage.",
    image: "/images/betta.png",
    varieties: ["Dragon", "Yellow Mustard", "Orange Mustard", "Red Butterfly", "Blue Rosetail", "Platinum", "Thai Flag", "Green Rosetail"],
    badges: ["Wholesale", "Retail"]
  },
  {
    id: "tetra",
    name: "Glow Tetra",
    description: "Luminous tetra varieties that add a glow to any freshwater aquarium.",
    image: "/images/tetra.png",
    varieties: ["Red", "Green", "Yellow", "Orange", "Blue", "White"],
    badges: ["Wholesale", "Retail"]
  },
  {
    id: "barb",
    name: "Barb Species",
    description: "Active, schooling fish that bring energy to your tank.",
    image: "https://images.unsplash.com/photo-1520038410233-7141f71dfbc9?auto=format&fit=crop&q=80&w=800",
    varieties: ["Red Tiger Barb"],
    badges: ["Wholesale", "Retail"]
  },
  {
    id: "goldfish",
    name: "Goldfish Species",
    description: "Timeless favorites with unique ornamental features.",
    image: "/images/goldfish.png",
    varieties: ["Oranda", "Red Cap", "Panda"],
    badges: ["Wholesale", "Retail"]
  },
  {
    id: "angel",
    name: "Angel Fish Species",
    description: "Graceful and majestic cichlids for large planted aquariums.",
    image: "/images/angelfish.png",
    varieties: ["Veiltail", "Normal Black Marble", "Platinum", "Wild"],
    badges: ["Wholesale", "Retail"]
  }
];

const FishCollectionPage = () => {
  return (
    <main className="pt-24 min-h-screen">
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6 font-primary">Our Fish Collection</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our diverse varieties of healthy, farm-raised aquarium fish. We maintain the highest breeding standards for all our species.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {fishCategories.map((cat, idx) => (
              <motion.div 
                key={cat.id}
                id={cat.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:items-center`}
              >
                <div className="lg:w-1/2 overflow-hidden rounded-[40px] shadow-2xl relative group">
                  <img 
                    src={cat.image} 
                    alt={cat.name} 
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="lg:w-1/2 space-y-8">
                  <div className="flex gap-2">
                    {cat.badges.map(badge => (
                      <span key={badge} className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">
                        {badge}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-4xl font-bold text-blue-900">{cat.name}</h2>
                  <p className="text-xl text-gray-600 leading-relaxed">{cat.description}</p>
                  
                  <div className="space-y-4">
                    <h4 className="text-lg font-bold text-blue-900 uppercase tracking-wide">Varieties We Supply:</h4>
                    <div className="flex flex-wrap gap-3">
                      {cat.varieties.map(variety => (
                        <div key={variety} className="px-5 py-3 bg-slate-50 border border-gray-100 rounded-2xl text-gray-700 font-medium hover:border-blue-300 hover:bg-white hover:shadow-md transition-all cursor-default">
                          {variety}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <button className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold shadow-lg transition-all transform hover:scale-105">
                    Enquire About {cat.name}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-blue-900 text-white text-center">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div>
              <p className="text-5xl font-bold mb-2">50+</p>
              <p className="text-blue-300">Varieties</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">100%</p>
              <p className="text-blue-300">Healthy</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">24/7</p>
              <p className="text-blue-300">Care</p>
            </div>
            <div>
              <p className="text-5xl font-bold mb-2">Fast</p>
              <p className="text-blue-300">Delivery</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default FishCollectionPage;
