import { useRef } from 'react';
import { categoriesConfig } from '../config';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

function CategoryCard({ category, index }: { category: typeof categoriesConfig[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const isLarge = index === 0;

  return (
    <motion.div
      ref={cardRef}
      style={{ y }}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative overflow-hidden cursor-pointer ${
        isLarge ? 'row-span-2' : ''
      }`}
    >
      <a href={category.href} className="block h-full">
        {/* Image */}
        <div className="relative h-full overflow-hidden">
          <motion.img
            src={category.image}
            alt={category.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
          
          {/* Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
            >
              <h3
                className="text-3xl lg:text-4xl font-semibold text-white mb-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                {category.title}
              </h3>
              <p className="text-white/80 text-sm lg:text-base max-w-xs">
                {category.description}
              </p>
              
              {/* Explore Link */}
              <div className="flex items-center gap-2 mt-4 text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                <span className="text-sm font-medium tracking-wide">Explore</span>
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </motion.div>
          </div>
        </div>
      </a>
    </motion.div>
  );
}

export function CategoryShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="categories" className="py-24 lg:py-32 bg-white" ref={sectionRef}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
            Discover Our World
          </p>
          <h2
            className="text-4xl lg:text-5xl font-semibold text-black"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Shop by Category
          </h2>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 h-auto md:h-[700px]">
          {/* Men - Large Card */}
          <CategoryCard category={categoriesConfig[0]} index={0} />
          
          {/* Right Column */}
          <div className="grid grid-rows-2 gap-6 lg:gap-8">
            {/* Women */}
            <CategoryCard category={categoriesConfig[1]} index={1} />
            {/* Kids */}
            <CategoryCard category={categoriesConfig[2]} index={2} />
          </div>
        </div>
      </div>
    </section>
  );
}
