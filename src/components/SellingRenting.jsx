import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function SellingRenting() {
  return (
    <section className="py-20 bg-[#1A1A2E] overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-3">List With Us</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Are You Selling Or<br />
              <span className="text-[#E8762A]">Renting</span> Your Property?
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              List your property with PropEase and reach thousands of qualified buyers and renters. Our AI-powered marketing tools ensure maximum visibility for your listing.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Free professional photography & virtual tours',
                'Listed on 50+ major real estate platforms',
                'Dedicated agent assigned to your property',
                'Average 30% faster sales than market average',
              ].map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle size={16} className="text-[#E8762A] shrink-0 mt-0.5" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex items-center justify-center gap-2 bg-[#E8762A] hover:bg-[#C85E18] text-white font-bold px-7 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-900 group">
                List My Property
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="flex items-center justify-center gap-2 border border-gray-600 text-gray-300 hover:text-white hover:border-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-300">
                Learn More
              </button>
            </div>
          </motion.div>

          {/* Right: Agent Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center"
          >
            {/* Background decoration */}
            <div className="absolute bottom-0 w-72 h-72 bg-[#E8762A]/10 rounded-full blur-3xl" />
            <div className="absolute top-10 right-10 w-32 h-32 bg-[#E8762A]/20 rounded-full -z-0" />

            {/* Image */}
            <div className="relative z-10 w-72 h-96 md:w-80 md:h-[440px]">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                alt="Real estate agent"
                className="w-full h-full object-cover rounded-2xl shadow-2xl"
                loading="lazy"
              />

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#E8762A] text-white rounded-2xl p-4 shadow-xl">
                <div className="text-2xl font-bold">15+</div>
                <div className="text-xs opacity-90">Years Exp.</div>
              </div>

              {/* Bottom floating card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl">
                <div className="font-bold text-gray-900 text-sm">John Matthews</div>
                <div className="text-gray-400 text-xs">Senior Property Agent</div>
                <div className="flex items-center gap-0.5 mt-1">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#E8762A"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z"/></svg>
                  ))}
                  <span className="text-xs text-gray-500 ml-1">4.9</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
