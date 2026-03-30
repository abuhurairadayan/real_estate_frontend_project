import { MapPin, Bed, Bath, Maximize, Calendar, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { openHouses } from '../data/properties';

function OpenHouseCard({ item }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group border border-gray-100 flex flex-col md:flex-row"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-48 md:h-auto md:w-56 shrink-0">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 bg-[#E8762A] text-white text-xs font-semibold px-3 py-1 rounded-full">
          Open House
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col justify-between flex-1">
        <div>
          <h3 className="font-bold text-gray-900 text-base mb-1 hover:text-[#E8762A] transition-colors cursor-pointer" style={{ fontFamily: 'Poppins, sans-serif' }}>
            {item.title}
          </h3>
          <div className="flex items-center gap-1.5 text-gray-400 text-sm mb-3">
            <MapPin size={13} />
            <span>{item.location}</span>
          </div>

          <div className="flex items-center gap-4 text-gray-500 text-xs mb-4">
            <div className="flex items-center gap-1"><Bed size={13} className="text-[#E8762A]" /> {item.beds} Beds</div>
            <div className="flex items-center gap-1"><Bath size={13} className="text-[#E8762A]" /> {item.baths} Baths</div>
            <div className="flex items-center gap-1"><Maximize size={13} className="text-[#E8762A]" /> {item.sqft.toLocaleString()} sqft</div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-0.5">
              <Calendar size={12} className="text-[#E8762A]" />
              <span>{item.date}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock size={12} className="text-[#E8762A]" />
              <span>{item.time}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#E8762A] text-sm">{item.price}</span>
            <button className="bg-[#E8762A] hover:bg-[#C85E18] text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors">
              Register
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function OpenHouses() {
  return (
    <section className="py-20 bg-[#F7F7F7]">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-2">Upcoming Events</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Open Houses Listing
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#E8762A] hover:text-[#C85E18] transition-colors">
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {openHouses.map((item) => (
            <OpenHouseCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
