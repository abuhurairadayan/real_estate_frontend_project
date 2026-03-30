import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { blogPosts } from '../data/blog';

function BlogCard({ post, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-52">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 bg-[#E8762A] text-white text-xs font-semibold px-3 py-1 rounded-full">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
          <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
        </div>

        <h3 className="font-bold text-gray-900 text-base mb-3 leading-snug hover:text-[#E8762A] transition-colors cursor-pointer group-hover:text-[#E8762A]" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {post.title}
        </h3>

        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">
          {post.excerpt}
        </p>

        <a href="#" className="inline-flex items-center gap-1.5 text-[#E8762A] font-semibold text-sm hover:gap-2.5 transition-all duration-300 group-hover:gap-2.5">
          Read More <ArrowRight size={15} />
        </a>
      </div>
    </motion.article>
  );
}

export default function BlogSection() {
  return (
    <section id="blog" className="py-20 bg-[#F7F7F7]">
      <div className="container">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#E8762A] font-semibold text-sm uppercase tracking-widest mb-2">Latest Articles</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Insight & Opinion
            </h2>
          </div>
          <a href="#" className="hidden md:flex items-center gap-1 text-sm font-semibold text-[#E8762A] hover:text-[#C85E18] transition-colors">
            View All Posts →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
