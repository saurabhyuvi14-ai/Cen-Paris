import { useRef, useState, useEffect } from 'react';
import { testimonialsConfig } from '../config';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextTestimonial = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % testimonialsConfig.length);
  };

  const prevTestimonial = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + testimonialsConfig.length) % testimonialsConfig.length);
  };

  // Auto-rotate
  useEffect(() => {
    const timer = setInterval(nextTestimonial, 5000);
    return () => clearInterval(timer);
  }, []);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <section ref={sectionRef} className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
            Client Stories
          </p>
          <h2
            className="text-4xl lg:text-5xl font-semibold text-black"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            What Our Customers Say
          </h2>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          {/* Quote Icon */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="absolute -top-8 left-1/2 -translate-x-1/2 z-10"
          >
            <Quote className="w-16 h-16 text-gray-200" />
          </motion.div>

          {/* Main Content */}
          <div className="relative h-[400px] md:h-[350px] overflow-hidden">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={activeIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex flex-col items-center text-center"
              >
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="w-20 h-20 rounded-full overflow-hidden mb-6 ring-4 ring-gray-100"
                >
                  <img
                    src={testimonialsConfig[activeIndex].image}
                    alt={testimonialsConfig[activeIndex].name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Quote */}
                <p
                  className="text-xl md:text-2xl text-gray-700 max-w-2xl leading-relaxed mb-8"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  "{testimonialsConfig[activeIndex].quote}"
                </p>

                {/* Author */}
                <div>
                  <p className="font-semibold text-black">
                    {testimonialsConfig[activeIndex].name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonialsConfig[activeIndex].role} · {testimonialsConfig[activeIndex].location}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prevTestimonial}
              className="p-3 border border-gray-300 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonialsConfig.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setDirection(index > activeIndex ? 1 : -1);
                    setActiveIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? 'bg-black w-6'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 border border-gray-300 rounded-full hover:bg-black hover:text-white hover:border-black transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
