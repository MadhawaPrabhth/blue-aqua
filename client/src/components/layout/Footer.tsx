"use client";

import React from "react";
import Link from "next/link";
import { Fish, Mail, Phone, MapPin, Globe, Share2, Award } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-lg flex items-center justify-center">
                <Fish className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-blue-900">
                Blue Aqua
              </span>
            </Link>
            <p className="text-gray-600 leading-relaxed">
              Premium aquarium fish farm dedicated to breeding high-quality ornamental fish. We supply healthy, colorful species for both wholesale and retail customers worldwide.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                <Share2 size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">Our Story</Link></li>
              <li><Link href="/fish-collection" className="text-gray-600 hover:text-blue-600 transition-colors">Fish Collection</Link></li>
              <li><Link href="/store" className="text-gray-600 hover:text-blue-600 transition-colors">Store</Link></li>
              <li><Link href="/gallery" className="text-gray-600 hover:text-blue-600 transition-colors">Photo Gallery</Link></li>
              <li><Link href="/wholesale" className="text-gray-600 hover:text-blue-600 transition-colors">Wholesale Program</Link></li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-lg font-bold text-blue-900 mb-6 uppercase tracking-wider">Categories</h3>
            <ul className="space-y-4">
              <li><Link href="/fish-collection#betta" className="text-gray-600 hover:text-blue-600 transition-colors">Betta Fish</Link></li>
              <li><Link href="/fish-collection#guppy" className="text-gray-600 hover:text-blue-600 transition-colors">Guppy Varieties</Link></li>
              <li><Link href="/store?cat=foods" className="text-gray-600 hover:text-blue-600 transition-colors">Fish Foods</Link></li>
              <li><Link href="/store?cat=medicines" className="text-gray-600 hover:text-blue-600 transition-colors">Fish Medicines</Link></li>
              <li><Link href="/store?cat=accessories" className="text-gray-600 hover:text-blue-600 transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-blue-900 mb-6 uppercase tracking-wider">Get In Touch</h3>
            <div className="flex items-start space-x-3 text-gray-600">
              <MapPin className="text-blue-600 flex-shrink-0 mt-1" size={20} />
              <span>Blue Aqua Farm Road, Aqua Valley, 56789</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600">
              <Phone className="text-blue-600 flex-shrink-0" size={20} />
              <span>+1 (234) 567-890</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-600">
              <Mail className="text-blue-600 flex-shrink-0" size={20} />
              <span>info@blueaquafishfarm.com</span>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Blue Aqua Fish Farm. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-blue-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-blue-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
