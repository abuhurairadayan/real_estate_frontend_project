import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';

const features = [
  'Competitive rates from leading lenders',
  'Pre-approval in as little as 24 hours',
  'Expert mortgage advisors available 24/7',
  'No hidden fees — 100% transparent process',
];

export default function HomeLoan() {
  return (
    <section className="py-20 bg-[#F7F7F7]">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px] lg:h-[480px]">
              <img
                src="https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80"
                alt="Home loan consultation"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#E8762A] rounded-xl flex items-center justify-center shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">Low Interest Rates</div>
                    <div className="text-gray-500 text-xs">Starting from 3.2% APR</div>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="font-bold text-[#E8762A] text-xl">3.2%</div>
                    <div className="text-gray-400 text-xs">APR</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative shape */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-[#E8762A]/10 rounded-full -z-10" />
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#E8762A]/20 rounded-full -z-10" />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-3">Home Financing</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Do You Need a<br />Home Loan?
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              We've partnered with top lenders to bring you the most competitive mortgage rates. Whether you're buying your first home or refinancing, our experts are here to guide you.
            </p>

            <ul className="space-y-3 mb-8">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle size={18} className="text-[#E8762A] shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <button className="flex items-center gap-2 bg-[#E8762A] hover:bg-[#C85E18] text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-300 shadow-lg hover:shadow-orange-200 hover:shadow-xl group">
              Apply for a Loan
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
