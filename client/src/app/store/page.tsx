"use client";

import React, { useState } from "react";
import { Search, Filter, ShoppingCart, Eye, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

const products = [
  // Fish Foods
  { id: "p1", name: "Galaxy Fish Food", category: "Fish Foods", label: "Retail", price: "15.99", stock: "In Stock", img: "/images/store-hero.png" },
  { id: "p2", name: "Decapsuled Brine Shrimp", category: "Fish Foods", label: "Wholesale", price: "12.50", stock: "In Stock", img: "/images/store-hero.png" },
  // Accessories
  { id: "p3", name: "High Performance Air Pump", category: "Accessories", label: "Retail", price: "25.00", stock: "In Stock", img: "/images/store-hero.png" },
  { id: "p4", name: "Durable Air Tube (5m)", category: "Accessories", label: "Retail", price: "5.00", stock: "In Stock", img: "/images/store-hero.png" },
  // Medicines
  { id: "p5", name: "Metholine Blue", category: "Medicines", label: "Wholesale", price: "8.99", stock: "In Stock", img: "/images/store-hero.png" },
  { id: "p6", name: "Anticloro", category: "Medicines", label: "Retail", price: "6.50", stock: "In Stock", img: "/images/store-hero.png" },
];

const StorePage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Fish Foods", "Accessories", "Medicines", "Wholesale", "Retail"];

  const filteredProducts = products.filter(p => {
    if (activeCategory === "All") return true;
    if (activeCategory === "Wholesale") return p.label === "Wholesale";
    if (activeCategory === "Retail") return p.label === "Retail";
    return p.category === activeCategory;
  });

  return (
    <main className="pt-24 min-h-screen bg-slate-50/50">
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <h1 className="text-4xl font-extrabold text-blue-900 mb-2">Our Store</h1>
              <p className="text-gray-500">Premium quality products for your aquatic world.</p>
            </div>
            
            <div className="flex bg-slate-100 p-1.5 rounded-2xl overflow-x-auto no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                    activeCategory === cat 
                      ? "bg-white text-blue-600 shadow-sm" 
                      : "text-gray-500 hover:text-blue-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search and Sort Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
              />
            </div>
            <button className="flex items-center gap-2 px-6 py-4 bg-white border border-gray-100 rounded-2xl text-gray-700 font-bold hover:bg-slate-50 transition-all shadow-sm">
              <SlidersHorizontal className="w-5 h-5" />
              Sort By
            </button>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-[32px] overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group">
                <div className="relative h-64 overflow-hidden">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      product.label === "Wholesale" ? "bg-blue-600 text-white" : "bg-cyan-500 text-white"
                    }`}>
                      {product.label}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                     <button className="p-3 bg-white/80 backdrop-blur-md rounded-2xl text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                        <Eye size={18} />
                     </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-blue-600 text-xs font-bold uppercase mb-2">{product.category}</p>
                  <h3 className="text-lg font-bold text-blue-900 mb-4 line-clamp-1">{product.name}</h3>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <span className="text-xs text-gray-400">Price From</span>
                      <p className="text-2xl font-black text-blue-900">${product.price}</p>
                    </div>
                    <span className="text-xs font-bold text-green-500 flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full" /> {product.stock}
                    </span>
                  </div>
                  
                  <button className="w-full py-4 bg-slate-50 hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group/btn">
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-xl font-medium">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default StorePage;
