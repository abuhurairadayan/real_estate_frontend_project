import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../data/testimonials';

function TestimonialCard({ t, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white rounded-2xl p-7 shadow-md hover:shadow-xl transition-all duration-300 relative border border-gray-100"
    >
      {/* Quote icon */}
      <div className="absolute top-5 right-5 text-[#E8762A]/20">
        <Quote size={40} strokeWidth={1} />
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star key={i} size={14} className="fill-[#E8762A] text-[#E8762A]" />
        ))}
      </div>

      <p className="text-gray-600 text-sm leading-relaxed mb-5 relative z-10">
        "{t.text}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <img
          src={t.avatar}
          alt={t.name}
          className="w-12 h-12 rounded-full object-cover ring-2 ring-[#E8762A]/30"
        />
        <div>
          <div className="font-bold text-gray-900 text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>{t.name}</div>
          <div className="text-gray-400 text-xs">{t.role}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-3">What Clients Say</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Client Testimonials
          </h2>
          <p className="text-gray-500 text-sm max-w-xl mx-auto">
            Don't just take our word for it. Here's what our happy clients have to say about their PropEase experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-14 pt-10 border-t border-gray-100 flex flex-wrap items-center justify-center gap-8 opacity-50">
          {['Zillow', 'Realtor.com', 'Forbes', 'Inc 5000', 'BBB A+'].map((b) => (
            <span key={b} className="text-gray-400 font-bold text-lg tracking-tight">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
