import { useState } from 'react';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const tabs = ['Buy', 'Rent', 'Sell'];
const locations = ['Beverly Hills, CA', 'Manhattan, NY', 'Miami, FL', 'Austin, TX', 'Seattle, WA'];
const types = ['All Types', 'House', 'Villa', 'Apartment', 'Office', 'Townhouse'];
const prices = ['Any Price', 'Under $500K', '$500K–$1M', '$1M–$2M', '$2M–$5M', '$5M+'];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('Buy');

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=90')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />

      <div className="container relative z-10 pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#E8762A]/20 border border-[#E8762A]/40 text-[#F5A55A] text-sm font-medium px-4 py-1.5 rounded-full mb-5">
            <span className="w-2 h-2 bg-[#E8762A] rounded-full animate-pulse" />
            Over 50,000+ Properties Available
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Search <span className="text-[#E8762A]">Luxury</span><br />Homes
          </h1>
          <p className="text-lg text-gray-300 mb-10 max-w-xl">
            Find your perfect home from thousands of verified listings. The finest properties in the most sought-after neighborhoods.
          </p>

          {/* Search Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab
                      ? 'text-[#E8762A] border-b-2 border-[#E8762A] bg-orange-50'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Filters */}
            <div className="p-4 flex flex-col md:flex-row gap-3">
              {/* Location */}
              <div className="flex-1 relative">
                <label className="text-xs text-gray-400 font-medium mb-1 block">Location</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 hover:border-[#E8762A] transition-colors cursor-pointer">
                  <MapPin size={16} className="text-[#E8762A] shrink-0" />
                  <select className="w-full text-sm text-gray-700 bg-transparent outline-none cursor-pointer appearance-none">
                    <option value="">Search Location...</option>
                    {locations.map(l => <option key={l}>{l}</option>)}
                  </select>
                  <ChevronDown size={14} className="text-gray-400 shrink-0" />
                </div>
              </div>

              {/* Type */}
              <div className="flex-1 relative">
                <label className="text-xs text-gray-400 font-medium mb-1 block">Property Type</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 hover:border-[#E8762A] transition-colors cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8762A" strokeWidth="2" className="shrink-0">
                    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
                  </svg>
                  <select className="w-full text-sm text-gray-700 bg-transparent outline-none cursor-pointer appearance-none">
                    {types.map(t => <option key={t}>{t}</option>)}
                  </select>
                  <ChevronDown size={14} className="text-gray-400 shrink-0" />
                </div>
              </div>

              {/* Price */}
              <div className="flex-1 relative">
                <label className="text-xs text-gray-400 font-medium mb-1 block">Price Range</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2.5 hover:border-[#E8762A] transition-colors cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E8762A" strokeWidth="2" className="shrink-0">
                    <circle cx="12" cy="12" r="10"/><path d="M12 6v2m0 8v2M9.5 9h3a1.5 1.5 0 010 3H12a1.5 1.5 0 010 3H9"/>
                  </svg>
                  <select className="w-full text-sm text-gray-700 bg-transparent outline-none cursor-pointer appearance-none">
                    {prices.map(p => <option key={p}>{p}</option>)}
                  </select>
                  <ChevronDown size={14} className="text-gray-400 shrink-0" />
                </div>
              </div>

              {/* Search Button */}
              <div className="flex flex-col justify-end">
                <div className="text-xs text-transparent mb-1">.</div>
                <button className="flex items-center gap-2 bg-[#E8762A] hover:bg-[#C85E18] text-white font-semibold px-7 py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-200 hover:shadow-xl whitespace-nowrap">
                  <Search size={16} />
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-8">
            {[
              { value: '50K+', label: 'Properties' },
              { value: '12K+', label: 'Happy Clients' },
              { value: '98%', label: 'Satisfaction' },
              { value: '15+', label: 'Years Experience' },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <div className="text-2xl font-bold text-[#E8762A]">{stat.value}</div>
                <div className="text-sm text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
