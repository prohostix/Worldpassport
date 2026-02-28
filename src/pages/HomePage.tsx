import HeroSection from '../sections/HeroSection';
import CountriesMosaic from '../sections/CountriesMosaic';
import DestinationsRow from '../sections/DestinationsRow';
import AboutStatement from '../sections/AboutStatement';
import ProgramsGrid from '../sections/ProgramsGrid';
import WhyChooseUs from '../sections/WhyChooseUs';
import ServicesMosaic from '../sections/ServicesMosaic';
import SuccessMetrics from '../sections/SuccessMetrics';
import BlogGrid from '../sections/BlogGrid';
import TestimonialsRow from '../sections/TestimonialsRow';
import FAQAccordion from '../sections/FAQAccordion';
import ContactFooter from '../sections/ContactFooter';

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <CountriesMosaic />
            <DestinationsRow showHeader={true} />
            <AboutStatement />
            <ProgramsGrid showHeader={true} />
            <WhyChooseUs />
            <ServicesMosaic />
            <SuccessMetrics />
            <BlogGrid showHeader={true} />
            <TestimonialsRow />
            <FAQAccordion />
            <ContactFooter />
        </>
    );
}
