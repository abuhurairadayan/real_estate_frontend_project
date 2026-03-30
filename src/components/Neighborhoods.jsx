import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';

const neighborhoods = [
  { name: 'Beverly Hills', count: '240 Properties', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80', large: true },
  { name: 'Manhattan', count: '580 Properties', image: 'https://images.unsplash.com/photo-1534430480872-3498386e7856?w=600&q=80', large: false },
  { name: 'Miami Beach', count: '320 Properties', image: 'https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=600&q=80', large: false },
  { name: 'Austin Downtown', count: '180 Properties', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=600&q=80', large: false },
  { name: 'Seattle', count: '410 Properties', image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?w=600&q=80', large: false },
  { name: 'San Francisco', count: '295 Properties', image: 'https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=600&q=80', large: true },
];

export default function Neighborhoods() {
  return (
    <section id="neighborhoods" className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-3">Prime Locations</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Explore The Neighborhoods
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm">
            Discover the most sought-after neighborhoods across the country with thousands of listings waiting for you.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Large card 1 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="col-span-2 row-span-2 relative rounded-2xl overflow-hidden h-80 md:h-auto cursor-pointer group"
          >
            <img src={neighborhoods[0].image} alt={neighborhoods[0].name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin size={14} className="text-[#E8762A]" />
                <span className="text-xs text-gray-300">{neighborhoods[0].count}</span>
              </div>
              <h3 className="font-bold text-xl" style={{ fontFamily: 'Poppins, sans-serif' }}>{neighborhoods[0].name}</h3>
            </div>
          </motion.div>

          {/* Smaller cards */}
          {neighborhoods.slice(1, 5).map((n, i) => (
            <motion.div
              key={n.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl overflow-hidden h-36 md:h-44 cursor-pointer group"
            >
              <img src={n.image} alt={n.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-3 left-3 text-white">
                <div className="flex items-center gap-1 mb-0.5">
                  <MapPin size={11} className="text-[#E8762A]" />
                  <span className="text-xs text-gray-300">{n.count}</span>
                </div>
                <h3 className="font-bold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{n.name}</h3>
              </div>
            </motion.div>
          ))}

          {/* Large card 2 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="col-span-2 relative rounded-2xl overflow-hidden h-36 md:h-44 cursor-pointer group"
          >
            <img src={neighborhoods[5].image} alt={neighborhoods[5].name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute bottom-3 left-4 text-white">
              <div className="flex items-center gap-1.5 mb-1">
                <MapPin size={13} className="text-[#E8762A]" />
                <span className="text-xs text-gray-300">{neighborhoods[5].count}</span>
              </div>
              <h3 className="font-bold text-lg" style={{ fontFamily: 'Poppins, sans-serif' }}>{neighborhoods[5].name}</h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
