"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { ShoppingCart, Heart, ShieldCheck, Truck, ChevronRight, Star } from "lucide-react";
import Link from "next/link";

const products = [
  { id: "p1", name: "Galaxy Fish Food", category: "Fish Foods", label: "Retail", price: "15.99", stock: "In Stock", img: "https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&q=80&w=800", desc: "Premium high-protein flakes for all tropical aquarium fish. Enhanced with natural color boosters for more vibrant scales." },
  // ... more products could be here
];

const ProductDetailsPage = () => {
  const { id } = useParams();
  const [qty, setQty] = useState(1);
  
  // Find product or use default
  const product = products.find(p => p.id === id) || products[0];

  return (
    <main className="pt-24 min-h-screen pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-8 py-4">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight size={14} />
          <Link href="/store" className="hover:text-blue-600">Store</Link>
          <ChevronRight size={14} />
          <span className="text-blue-900 font-bold">{product.name}</span>
        </nav>

        <div className="flex flex-col lg:flex-row gap-16">
          {/* Gallery */}
          <div className="lg:w-1/2">
            <div className="rounded-[40px] overflow-hidden bg-slate-100 aspect-square mb-6 group cursor-zoom-in">
              <img src={product.img} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            </div>
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map(i => (
                 <div key={i} className="rounded-2xl overflow-hidden bg-slate-100 aspect-square cursor-pointer border-2 border-transparent hover:border-blue-600 transition-all">
                    <img src={product.img} alt="Thumb" className="w-full h-full object-cover" />
                 </div>
               ))}
            </div>
          </div>

          {/* Details */}
          <div className="lg:w-1/2">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider">{product.category}</span>
                <span className="text-green-500 font-bold text-sm flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full" /> {product.stock}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-4">{product.name}</h1>
              <div className="flex items-center gap-2 mb-6">
                 <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                 </div>
                 <span className="text-gray-400 text-sm">(12 Customer Reviews)</span>
              </div>
              <p className="text-4xl font-black text-blue-600 mb-8">${product.price}</p>
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {product.desc}
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-6">
                <div className="flex items-center bg-slate-100 rounded-2xl p-1">
                  <button onClick={() => setQty(Math.max(1, qty-1))} className="w-12 h-12 flex items-center justify-center font-bold text-lg hover:text-blue-600">-</button>
                  <span className="w-12 text-center font-bold">{qty}</span>
                  <button onClick={() => setQty(qty+1)} className="w-12 h-12 flex items-center justify-center font-bold text-lg hover:text-blue-600">+</button>
                </div>
                <button className="flex-1 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-[24px] font-black text-lg transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3">
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button className="w-16 h-16 flex items-center justify-center border border-gray-200 rounded-[24px] text-gray-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all">
                   <Heart size={24} />
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="p-6 bg-slate-50 rounded-3xl flex items-center gap-4">
                    <Truck className="text-blue-600" size={32} />
                    <div>
                       <p className="font-bold text-blue-900">Free Shipping</p>
                       <p className="text-xs text-gray-500">On orders over $100</p>
                    </div>
                 </div>
                 <div className="p-6 bg-slate-50 rounded-3xl flex items-center gap-4">
                    <ShieldCheck className="text-blue-600" size={32} />
                    <div>
                       <p className="font-bold text-blue-900">Secure Payment</p>
                       <p className="text-xs text-gray-500">100% Secure Transaction</p>
                    </div>
                 </div>
              </div>
            </div>

            {/* Tabs placeholder */}
            <div className="mt-12 border-t border-gray-100 pt-12">
               <div className="flex gap-8 border-b border-gray-100 mb-8">
                  <button className="pb-4 border-b-2 border-blue-600 font-bold text-blue-900">Description</button>
                  <button className="pb-4 border-b-2 border-transparent text-gray-400 font-bold hover:text-blue-900 transition-all">Additional Info</button>
                  <button className="pb-4 border-b-2 border-transparent text-gray-400 font-bold hover:text-blue-900 transition-all">Reviews (12)</button>
               </div>
               <div className="text-gray-600 leading-relaxed">
                  <p>Our Galaxy Fish Food is formulated with the highest quality ingredients to ensure your fish grow healthy and showcase their best colors. Contains vitamin C and minerals for immune system support.</p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailsPage;
