import { motion } from 'framer-motion';

const categories = [
  { label: 'House', count: '1,200+', icon: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/>
      <path d="M9 21V12h6v9"/>
    </svg>
  )},
  { label: 'Villa', count: '340+', icon: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="10" width="20" height="11" rx="1"/>
      <path d="M6 10V7a1 1 0 011-1h10a1 1 0 011 1v3"/>
      <path d="M12 3v4M9 6h6"/>
    </svg>
  )},
  { label: 'Apartment', count: '2,800+', icon: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="2" width="18" height="20" rx="1"/>
      <path d="M9 22V12h6v10M7 6h2M7 10h2M15 6h2M15 10h2"/>
    </svg>
  )},
  { label: 'Office', count: '620+', icon: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <path d="M8 4v4M16 4v4M2 12h20M8 16h2M14 16h2"/>
    </svg>
  )},
  { label: 'Building', count: '480+', icon: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="4" y="2" width="16" height="20" rx="1"/>
      <path d="M8 6h2M14 6h2M8 10h2M14 10h2M8 14h2M14 14h2M10 22v-4h4v4"/>
    </svg>
  )},
  { label: 'Townhouse', count: '890+', icon: (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1 11l5-5 5 5V21H1zM13 11l5-5 5 5V21H13z"/>
      <path d="M6 21v-5h4v5M18 21v-5h4v5"/>
    </svg>
  )},
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="container">
        <div className="text-center mb-10">
          <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-2">Browse By Type</p>
          <h2 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Try Searching For
          </h2>
        </div>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {categories.map((cat, i) => (
            <motion.div key={cat.label} variants={itemVariants}>
              <button className="w-full group flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-gray-100 hover:border-[#E8762A] hover:bg-[#FFF5EC] transition-all duration-300 cursor-pointer">
                <div className="text-gray-400 group-hover:text-[#E8762A] transition-colors duration-300">
                  {cat.icon}
                </div>
                <div className="text-center">
                  <div className="font-semibold text-gray-800 text-sm group-hover:text-[#E8762A] transition-colors">{cat.label}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{cat.count} listings</div>
                </div>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
