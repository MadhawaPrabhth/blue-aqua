import HeroSlider from "@/components/ui/HeroSlider";
import { Fish, ShoppingBag, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSlider />

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Welcome to Blue Aqua</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-blue-900 mb-6">Premium Aquarium Fish for Wholesale & Retail</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Blue Aqua Fish Farm brings you healthy, colorful, high-quality aquarium fish, fish foods, accessories, and medicines for both wholesale and retail customers. Our state-of-the-art breeding facility ensures the finest species reach your aquarium in peak health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Fish className="w-8 h-8" />, title: "Premium Varieties", desc: "Wide range of rare and vibrant species cultivated with care." },
              { icon: <ShoppingBag className="w-8 h-8" />, title: "Wholesale & Retail", desc: "Flexible buying options for hobbyists and business owners alike." },
              { icon: <ShieldCheck className="w-8 h-8" />, title: "Quality Guarantee", desc: "Healthy farm-raised fish with professional veterinary care." },
              { icon: <Truck className="w-8 h-8" />, title: "Secure Delivery", desc: "Expert packing and oxygen-enriched shipping for safe arrival." }
            ].map((item, idx) => (
              <div key={idx} className="p-8 bg-slate-50 rounded-3xl border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-2 group">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h4 className="text-xl font-bold text-blue-900 mb-3">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-blue-900 mb-4">Explore Our Collection</h2>
              <p className="text-gray-600">Discover a world of vibrant aquatic life from our farm.</p>
            </div>
            <Link href="/fish-collection" className="hidden md:flex items-center text-blue-600 font-bold hover:underline">
              View All Collection <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Betta Fish", img: "/images/betta.png", count: "12 varieties" },
              { name: "Guppies", img: "/images/guppy.png", count: "8 varieties" },
              { name: "Angel Fish", img: "/images/angelfish.png", count: "5 varieties" }
            ].map((cat, idx) => (
              <Link href={`/fish-collection#${cat.name.toLowerCase().replace(' ', '-')}`} key={idx} className="relative h-80 rounded-3xl overflow-hidden group">
                <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h4 className="text-2xl font-bold mb-1">{cat.name}</h4>
                  <p className="text-blue-200 text-sm">{cat.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-64 h-64 bg-cyan-200 rounded-full blur-3xl opacity-30 animate-pulse" />
              <img 
                src="https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=800" 
                alt="Our Farm" 
                className="rounded-[40px] shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-8 -right-8 bg-blue-600 text-white p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <p className="text-4xl font-bold mb-1">10+</p>
                <p className="text-blue-100">Years Excellence</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-4">Expert Farming</h2>
              <h3 className="text-4xl font-bold text-blue-900 mb-8">Why Choose Blue Aqua Fish Farm?</h3>
              <ul className="space-y-6">
                {[
                  { title: "Healthy farm-raised fish", desc: "Bred in controlled environments with optimal nutrition." },
                  { title: "Wide variety of species", desc: "From common favorites to rare designer strains." },
                  { title: "Wholesale & retail supply", desc: "Scaling requirements from one fish to thousands." },
                  { title: "Trusted professional care", desc: "A team of experts dedicated to aquatic life health." }
                ].map((point, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-1">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-blue-900 mb-1">{point.title}</h4>
                      <p className="text-gray-600">{point.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <Link href="/about" className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all inline-flex items-center">
                  Learn More About Us <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to beautify your aquarium?</h2>
          <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto">
            Whether you are looking for a single Betta or a thousand Guppies, we have you covered with the best quality and prices.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/store" className="px-10 py-5 bg-white text-blue-600 rounded-full font-bold text-lg hover:bg-blue-50 transition-all shadow-xl">
              Visit Online Store
            </Link>
            <Link href="/wholesale" className="px-10 py-5 bg-blue-900 text-white rounded-full font-bold text-lg hover:bg-blue-950 transition-all shadow-xl">
              Partner with Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
