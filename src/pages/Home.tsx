import { Hero } from '../sections/Hero';
import { CategoryShowcase } from '../sections/CategoryShowcase';
import { FeaturedProducts } from '../sections/FeaturedProducts';
import { NewArrivals } from '../sections/NewArrivals';
import { BrandStory } from '../sections/BrandStory';
import { Testimonials } from '../sections/Testimonials';
import { Newsletter } from '../sections/Newsletter';
import { Contact } from '../sections/Contact';

export function Home() {
    return (
        <>
            <Hero />
            <CategoryShowcase />
            <FeaturedProducts />
            <NewArrivals />
            <BrandStory />
            <Testimonials />
            <Newsletter />
            <Contact />
        </>
    );
}
