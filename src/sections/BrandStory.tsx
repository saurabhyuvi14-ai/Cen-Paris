import { useRef, useEffect, useState } from 'react';
import { brandStoryConfig } from '../config';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function AnimatedCounter({ value }: { value: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const numericValue = parseInt(value.replace(/\D/g, ''));
      const duration = 2000;
      const steps = 60;
      const increment = numericValue / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= numericValue) {
          setCount(numericValue);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  const displayValue = value.replace(/\d+/, count.toString());

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
    </span>
  );
}

export function BrandStory() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-gray-50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-[500px] lg:h-[700px] overflow-hidden rounded-lg"
          >
            <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
              <img
                src={brandStoryConfig.image}
                alt="CENPARIS Boutique"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Decorative Gold Line */}
            <motion.div
              initial={{ height: 0 }}
              animate={isInView ? { height: '100%' } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 top-0 w-1 bg-[#C9A962]"
            />
          </motion.div>

          {/* Content Side */}
          <div className="lg:pl-8">
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.5em' }}
              animate={isInView ? { opacity: 1, letterSpacing: '0.2em' } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-sm tracking-[0.2em] uppercase text-gray-500 mb-6"
            >
              {brandStoryConfig.label}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl lg:text-5xl font-semibold text-black mb-8"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {brandStoryConfig.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-gray-600 text-lg leading-relaxed mb-10"
            >
              {brandStoryConfig.body}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="grid grid-cols-3 gap-8 mb-10"
            >
              {brandStoryConfig.stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <p className="text-3xl lg:text-4xl font-semibold text-black">
                    <AnimatedCounter value={stat.value} />
                  </p>
                  <p className="text-sm text-gray-500 mt-2">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <a
                href="#"
                className="group inline-flex items-center gap-2 text-black font-medium hover:text-gray-600 transition-colors"
              >
                {brandStoryConfig.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
