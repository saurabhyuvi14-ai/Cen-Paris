// CENPARIS - Luxury Fashion E-Commerce Configuration

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "CENPARIS - Luxury Fashion",
  siteDescription: "Redefining Designer Fashion - Where Elegance Meets Modern Identity. Discover curated luxury clothing for Men, Women, and Kids.",
};

// Navigation Configuration
export interface NavLink {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
}

export interface DropdownItem {
  label: string;
  href: string;
  image?: string;
}

export const navConfig: NavLink[] = [
  {
    label: "Men",
    href: "#men",
    dropdown: [
      { label: "T-Shirts", href: "#", image: "/product-1.jpg" },
      { label: "Jeans", href: "#", image: "/product-2.jpg" },
      { label: "Trousers", href: "#", image: "/product-11.jpg" },
      { label: "Formals", href: "#", image: "/product-1.jpg" },
      { label: "Suits", href: "#", image: "/product-4.jpg" },
      { label: "Shorts", href: "#", image: "/product-11.jpg" },
    ],
  },
  {
    label: "Women",
    href: "#women",
    dropdown: [
      { label: "Party Wear", href: "#", image: "/product-3.jpg" },
      { label: "Saree", href: "#", image: "/product-5.jpg" },
      { label: "Lehenga", href: "#", image: "/product-3.jpg" },
      { label: "Kurti", href: "#", image: "/product-9.jpg" },
      { label: "Western Dresses", href: "#", image: "/product-5.jpg" },
    ],
  },
  {
    label: "Kids",
    href: "#kids",
    dropdown: [
      { label: "Casual Wear", href: "#", image: "/category-kids.jpg" },
      { label: "Party Wear", href: "#", image: "/product-3.jpg" },
      { label: "Winter Wear", href: "#", image: "/product-8.jpg" },
      { label: "Ethnic Wear", href: "#", image: "/product-5.jpg" },
    ],
  },
  { label: "Contact Us", href: "#contact" },
];

// Hero Section
export interface HeroConfig {
  caption: string;
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
  backgroundImage: string;
}

export const heroConfig: HeroConfig = {
  caption: "NEW COLLECTION 2024",
  headline: "Redefining Designer Fashion",
  subheadline: "Where Elegance Meets Modern Identity",
  ctaPrimary: "Shop Now",
  ctaSecondary: "Explore Collection",
  backgroundImage: "/hero-bg.jpg",
};

// Category Showcase
export interface Category {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
}

export const categoriesConfig: Category[] = [
  {
    id: "men",
    title: "Men",
    description: "Discover the latest trends in men's fashion",
    image: "/category-men.jpg",
    href: "#men",
  },
  {
    id: "women",
    title: "Women",
    description: "Elegant styles for every occasion",
    image: "/category-women.jpg",
    href: "#women",
  },
  {
    id: "kids",
    title: "Kids",
    description: "Adorable and comfortable for little ones",
    image: "/category-kids.jpg",
    href: "#kids",
  },
];

// Products Configuration
export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  sizes?: string[];
  description?: string;
}

export const featuredProductsConfig: Product[] = [
  {
    id: 1,
    name: "Classic White Shirt",
    price: 2499,
    image: "/product-1.jpg",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    description: "Timeless elegance in premium cotton",
  },
  {
    id: 2,
    name: "Slim Fit Jeans",
    price: 3999,
    image: "/product-2.jpg",
    category: "Men",
    sizes: ["30", "32", "34", "36"],
    description: "Modern fit with superior comfort",
  },
  {
    id: 3,
    name: "Elegant Evening Gown",
    price: 12999,
    image: "/product-3.jpg",
    category: "Women",
    sizes: ["XS", "S", "M", "L"],
    description: "Make a statement at any event",
    isNew: true,
  },
  {
    id: 4,
    name: "Designer Blazer",
    price: 8499,
    image: "/product-4.jpg",
    category: "Men",
    sizes: ["M", "L", "XL", "XXL"],
    description: "Sophisticated tailoring for the modern gentleman",
  },
  {
    id: 5,
    name: "Summer Floral Dress",
    price: 4999,
    image: "/product-5.jpg",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    description: "Vibrant prints for sunny days",
    isNew: true,
  },
  {
    id: 6,
    name: "Premium Leather Belt",
    price: 1999,
    image: "/product-6.jpg",
    category: "Accessories",
    sizes: ["32", "34", "36", "38"],
    description: "Crafted from genuine leather",
  },
];

export const newArrivalsConfig: Product[] = [
  {
    id: 7,
    name: "Silk Scarf",
    price: 1499,
    image: "/product-7.jpg",
    category: "Accessories",
    isNew: true,
    description: "Luxurious silk with artistic prints",
  },
  {
    id: 8,
    name: "Wool Coat",
    price: 15999,
    image: "/product-8.jpg",
    category: "Men",
    sizes: ["M", "L", "XL"],
    isNew: true,
    description: "Premium wool for winter warmth",
  },
  {
    id: 9,
    name: "Cashmere Sweater",
    price: 7999,
    image: "/product-9.jpg",
    category: "Women",
    sizes: ["S", "M", "L"],
    description: "Unparalleled softness and warmth",
  },
  {
    id: 10,
    name: "Pleated Skirt",
    price: 3499,
    image: "/product-10.jpg",
    category: "Women",
    sizes: ["XS", "S", "M", "L"],
    isNew: true,
    description: "Elegant pleats for graceful movement",
  },
  {
    id: 11,
    name: "Linen Trousers",
    price: 2999,
    image: "/product-11.jpg",
    category: "Men",
    sizes: ["30", "32", "34", "36"],
    description: "Breathable comfort for summer days",
  },
  {
    id: 12,
    name: "Velvet Blazer",
    price: 9999,
    image: "/product-12.jpg",
    category: "Women",
    sizes: ["S", "M", "L"],
    isNew: true,
    description: "Rich velvet for special occasions",
  },
];

// Brand Story Section
export interface BrandStoryConfig {
  label: string;
  headline: string;
  body: string;
  image: string;
  stats: { value: string; label: string }[];
  cta: string;
}

export const brandStoryConfig: BrandStoryConfig = {
  label: "OUR STORY",
  headline: "Crafting Elegance Since 2010",
  body: "CENPARIS was born from a passion for timeless fashion. We believe that true style transcends trends — it's about confidence, quality, and the perfect fit. Every piece in our collection is carefully curated to bring you the finest in designer fashion.",
  image: "/brand-story.jpg",
  stats: [
    { value: "50K+", label: "Happy Customers" },
    { value: "500+", label: "Curated Products" },
    { value: "15+", label: "Designer Partners" },
  ],
  cta: "Learn More About Us",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  image: string;
  quote: string;
}

export const testimonialsConfig: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Fashion Enthusiast",
    location: "Mumbai",
    image: "/avatar-1.jpg",
    quote: "The quality of their products is unmatched. Every piece I've ordered has exceeded my expectations. CENPARIS truly understands luxury fashion.",
  },
  {
    id: 2,
    name: "Rahul Verma",
    role: "Business Professional",
    location: "Delhi",
    image: "/avatar-2.jpg",
    quote: "Finally, a brand that understands modern elegance. CENPARIS has become my go-to for all occasions, from business meetings to weddings.",
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Interior Designer",
    location: "Bangalore",
    image: "/avatar-3.jpg",
    quote: "Exceptional service and stunning collections. Shopping here is always a delightful experience. The attention to detail is remarkable.",
  },
];

// Newsletter Section
export interface NewsletterConfig {
  headline: string;
  subheadline: string;
  placeholder: string;
  buttonText: string;
  privacyNote: string;
}

export const newsletterConfig: NewsletterConfig = {
  headline: "Join the CENPARIS Circle",
  subheadline: "Subscribe for exclusive offers, early access to new collections, and style inspiration delivered to your inbox.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
  privacyNote: "By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.",
};

// Footer Configuration
export interface FooterConfig {
  logo: string;
  tagline: string;
  quickLinks: { label: string; href: string }[];
  supportLinks: { label: string; href: string }[];
  contact: {
    email: string;
    phone: string;
    address: string;
  };
  socialLinks: { label: string; href: string; icon: string }[];
  copyright: string;
  bottomLinks: { label: string; href: string }[];
}

export const footerConfig: FooterConfig = {
  logo: "CENPARIS",
  tagline: "Redefining Designer Fashion",
  quickLinks: [
    { label: "Men", href: "#men" },
    { label: "Women", href: "#women" },
    { label: "Kids", href: "#kids" },
    { label: "New Arrivals", href: "#new-arrivals" },
    { label: "Sale", href: "#sale" },
  ],
  supportLinks: [
    { label: "Contact Us", href: "#contact" },
    { label: "FAQs", href: "#faqs" },
    { label: "Shipping", href: "#shipping" },
    { label: "Returns", href: "#returns" },
    { label: "Size Guide", href: "#size-guide" },
  ],
  contact: {
    email: "hello@cenparis.com",
    phone: "+91 98765 43210",
    address: "123 Fashion Street, Mumbai, India",
  },
  socialLinks: [
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Twitter", href: "#", icon: "twitter" },
    { label: "Pinterest", href: "#", icon: "pinterest" },
  ],
  copyright: "© 2024 CENPARIS. All rights reserved.",
  bottomLinks: [
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Terms of Service", href: "#terms" },
  ],
};

// Contact Page Configuration
export interface ContactConfig {
  title: string;
  subtitle: string;
  methods: {
    whatsapp: { label: string; value: string; link: string };
    instagram: { label: string; value: string; link: string };
    email: { label: string; value: string; link: string };
  };
  form: {
    title: string;
    fields: { name: string; label: string; type: string; required: boolean }[];
    submitButton: string;
    successMessage: string;
  };
}

export const contactConfig: ContactConfig = {
  title: "Get in Touch",
  subtitle: "We'd love to hear from you. Reach out through any of the channels below.",
  methods: {
    whatsapp: {
      label: "WhatsApp",
      value: "+91 98765 43210",
      link: "https://wa.me/919876543210",
    },
    instagram: {
      label: "Instagram",
      value: "@cenparis",
      link: "https://instagram.com/cenparis",
    },
    email: {
      label: "Email",
      value: "hello@cenparis.com",
      link: "mailto:hello@cenparis.com",
    },
  },
  form: {
    title: "Send us a Message",
    fields: [
      { name: "name", label: "Your Name", type: "text", required: true },
      { name: "email", label: "Email Address", type: "email", required: true },
      { name: "message", label: "Your Message", type: "textarea", required: true },
    ],
    submitButton: "Send Message",
    successMessage: "Thank you! Your message has been sent successfully.",
  },
};
