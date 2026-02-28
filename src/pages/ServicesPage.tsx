import ServicesMosaic from '../sections/ServicesMosaic';
import ContactFooter from '../sections/ContactFooter';

export default function ServicesPage() {
    return (
        <div className="pt-[72px]">
            {/* Compact Page Hero */}
            <div className="bg-navy border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                    <div className="flex flex-col items-center text-center gap-3">
                        <span className="micro-label text-gold">End-to-End Support</span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
                            Our <span className="text-gradient-gold">Services</span>
                        </h1>
                        <p className="text-white/60 text-base max-w-xl">
                            From counseling to visa processing to pre-departure support — we handle
                            every step of your study abroad journey.
                        </p>
                    </div>
                </div>
            </div>
            <ServicesMosaic showHeader={false} />
            <ContactFooter />
        </div>
    );
}
