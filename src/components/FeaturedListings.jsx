import { useState } from 'react';
import { Heart, MapPin, Bed, Bath, Maximize } from 'lucide-react';
import { motion } from 'framer-motion';
import { properties } from '../data/properties';

function PropertyCard({ property }) {
  const [liked, setLiked] = useState(false);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group border border-gray-100"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {/* Tag */}
        {property.tag && (
          <span className="absolute top-3 left-3 bg-[#E8762A] text-white text-xs font-semibold px-3 py-1 rounded-full">
            {property.tag}
          </span>
        )}
        {/* Status */}
        <span className={`absolute top-3 right-12 text-xs font-semibold px-3 py-1 rounded-full ${
          property.status === 'For Rent'
            ? 'bg-blue-500 text-white'
            : 'bg-green-500 text-white'
        }`}>
          {property.status}
        </span>
        {/* Heart */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-1.5 rounded-full shadow-md hover:scale-110 transition-transform"
          aria-label="Save property"
        >
          <Heart
            size={16}
            className={liked ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-gray-900 text-base leading-tight hover:text-[#E8762A] transition-colors cursor-pointer" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {property.title}
          </h3>
          <span className="text-[#E8762A] font-bold text-sm whitespace-nowrap ml-2">{property.price}</span>
        </div>

        <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-4">
          <MapPin size={13} className="shrink-0" />
          <span>{property.location}</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Bed size={14} className="text-[#E8762A]" />
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Bath size={14} className="text-[#E8762A]" />
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1 text-gray-500 text-xs">
            <Maximize size={14} className="text-[#E8762A]" />
            <span>{property.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedListings() {
  return (
    <section id="listings" className="py-20 bg-[#F7F7F7]">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-2">Premium Selection</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Today's Luxury Listings
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-[#E8762A] hover:text-[#C85E18] border border-[#E8762A] px-5 py-2.5 rounded-xl hover:bg-[#FFF5EC] transition-all duration-300"
          >
            View All Listings →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <a href="#" className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-[#E8762A] px-6 py-3 rounded-xl hover:bg-[#C85E18] transition-colors">
            View All Listings →
          </a>
        </div>
      </div>
    </section>
  );
}
