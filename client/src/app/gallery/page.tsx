"use client";

import React, { useState } from "react";
import { Maximize2 } from "lucide-react";

const images = [
  { id: 1, category: "Farm", url: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=800", caption: "Our breeding ponds" },
  { id: 2, category: "Fish", url: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=800", caption: "Show quality Betta" },
  { id: 3, category: "Fish", url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800", caption: "Vibrant Guppies" },
  { id: 4, category: "Facility", url: "https://images.unsplash.com/photo-1571752726703-5e74ac8691b6?auto=format&fit=crop&q=80&w=800", caption: "Clean tanks" },
  { id: 5, category: "Fish", url: "https://images.unsplash.com/photo-1520038410233-7141f71dfbc9?auto=format&fit=crop&q=80&w=800", caption: "Tiger Barb schooling" },
  { id: 6, category: "Farm", url: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?auto=format&fit=crop&q=80&w=800", caption: "Feeding time" },
];

const GalleryPage = () => {
  const [filter, setFilter] = useState("All");

  const filteredImages = filter === "All" ? images : images.filter(img => img.category === filter);

  return (
    <main className="pt-24 min-h-screen">
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6">Photo Gallery</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Take a look inside our farm and see our vibrant collection of aquarium life.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {["All", "Farm", "Fish", "Facility"].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold transition-all ${
                  filter === cat 
                    ? "bg-blue-600 text-white shadow-xl scale-105" 
                    : "bg-white text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
            {filteredImages.map(img => (
              <div key={img.id} className="relative group rounded-[32px] overflow-hidden break-inside-avoid shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer">
                <img src={img.url} alt={img.caption} className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                   <div className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                      <p className="text-white font-bold text-lg mb-1">{img.caption}</p>
                      <span className="text-blue-200 text-xs font-bold uppercase tracking-widest">{img.category}</span>
                   </div>
                   <button className="absolute top-6 right-6 p-4 bg-white/20 backdrop-blur-lg rounded-2xl text-white opacity-0 group-hover:opacity-100 transition-all">
                      <Maximize2 size={24} />
                   </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default GalleryPage;
