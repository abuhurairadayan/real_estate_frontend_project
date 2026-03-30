import { motion } from 'framer-motion';
import { Phone, ArrowRight } from 'lucide-react';

export default function WorkTogether() {
  return (
    <section className="py-20 bg-[#1A1A2E]">
      <div className="container">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#E8762A] to-[#F5A55A] p-10 md:p-16 text-center">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />

          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-white/80 font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</p>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Let's Work Together
              </h2>
              <p className="text-white/80 text-base max-w-xl mx-auto mb-8">
                Ready to find your perfect property? Our expert team is standing by, ready to make your real estate journey smooth and successful.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="flex items-center justify-center gap-2 bg-white text-[#E8762A] font-bold px-8 py-4 rounded-xl hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl group">
                  <Phone size={18} />
                  Contact Us Now
                </button>
                <button className="flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-xl hover:bg-white hover:text-[#E8762A] transition-all duration-300 group">
                  Browse Properties
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap gap-6 sm:gap-12 justify-center mt-10 pt-8 border-t border-white/20">
                {[
                  { v: '50K+', l: 'Properties' },
                  { v: '12K+', l: 'Happy Clients' },
                  { v: '500+', l: 'Expert Agents' },
                  { v: '15+', l: 'Years Experience' },
                ].map((s) => (
                  <div key={s.l} className="text-center">
                    <div className="text-white font-bold text-2xl">{s.v}</div>
                    <div className="text-white/70 text-xs mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
