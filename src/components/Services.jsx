import { motion } from 'framer-motion';
import { Search, FileText, Key } from 'lucide-react';

const services = [
  {
    icon: <Search size={32} strokeWidth={1.5} />,
    title: 'Find Your Dream Home',
    desc: 'Browse thousands of curated properties across top neighborhoods. We make it simple to discover your perfect match.',
  },
  {
    icon: <FileText size={32} strokeWidth={1.5} />,
    title: 'Evaluate Property Value',
    desc: 'Get accurate market valuations using our data-driven approach, helping you make the smartest investment decisions.',
  },
  {
    icon: <Key size={32} strokeWidth={1.5} />,
    title: 'Close the Deal Smoothly',
    desc: 'Our expert agents guide you through every step of the closing process — from offer to keys in hand, stress-free.',
  },
];

export default function Services() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-3">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Discover How We Can Help
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
            From search to close, we provide full-service real estate support tailored to your unique needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group p-8 rounded-2xl border-2 border-gray-100 hover:border-[#E8762A] hover:shadow-lg transition-all duration-300 text-center cursor-pointer"
            >
              <div className="w-16 h-16 bg-[#FFF5EC] rounded-2xl flex items-center justify-center mx-auto mb-5 text-[#E8762A] group-hover:bg-[#E8762A] group-hover:text-white transition-all duration-300">
                {s.icon}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-3" style={{ fontFamily: 'Poppins, sans-serif' }}>{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
