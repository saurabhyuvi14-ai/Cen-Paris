import { useRef, useState } from 'react';
import { contactConfig } from '../config';
import { motion, useInView } from 'framer-motion';
import { MessageCircle, Instagram, Mail, Send, Check, MapPin, Phone } from 'lucide-react';

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const contactMethods = [
    {
      icon: MessageCircle,
      label: contactConfig.methods.whatsapp.label,
      value: contactConfig.methods.whatsapp.value,
      href: contactConfig.methods.whatsapp.link,
      color: 'bg-green-500',
    },
    {
      icon: Instagram,
      label: contactConfig.methods.instagram.label,
      value: contactConfig.methods.instagram.value,
      href: contactConfig.methods.instagram.link,
      color: 'bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500',
    },
    {
      icon: Mail,
      label: contactConfig.methods.email.label,
      value: contactConfig.methods.email.value,
      href: contactConfig.methods.email.link,
      color: 'bg-blue-500',
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-gray-500 mb-4">
            Connect With Us
          </p>
          <h2
            className="text-4xl lg:text-5xl font-semibold text-black mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            {contactConfig.title}
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">{contactConfig.subtitle}</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-semibold mb-6">Reach Out Directly</h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.label}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-4 p-6 border border-gray-200 rounded-lg hover:border-black hover:shadow-lg transition-all group"
                >
                  <div className={`${method.color} p-3 rounded-lg text-white`}>
                    <method.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{method.label}</p>
                    <p className="font-medium text-black group-hover:text-gray-700 transition-colors">
                      {method.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="w-5 h-5 text-gray-500 mt-1" />
                <div>
                  <p className="font-medium">Visit Our Store</p>
                  <p className="text-gray-600 text-sm">123 Fashion Street, Mumbai, India</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-gray-500 mt-1" />
                <div>
                  <p className="font-medium">Customer Support</p>
                  <p className="text-gray-600 text-sm">+91 98765 43210 (Mon-Sat, 10AM-7PM)</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="bg-gray-50 p-8 rounded-lg"
          >
            <h3 className="text-xl font-semibold mb-6">{contactConfig.form.title}</h3>

            {isSubmitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center h-[300px] text-center"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-lg text-gray-700">{contactConfig.form.successMessage}</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {contactConfig.form.fields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {field.label}
                      {field.required && <span className="text-red-500">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        value={formData[field.name as keyof typeof formData]}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        required={field.required}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition-all resize-none"
                      />
                    ) : (
                      <input
                        type={field.type}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, [field.name]: e.target.value }))
                        }
                        required={field.required}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10 transition-all"
                      />
                    )}
                  </div>
                ))}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-black text-white py-4 font-medium tracking-wide hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      {contactConfig.form.submitButton}
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
