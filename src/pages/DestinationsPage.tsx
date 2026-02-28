import DestinationsRow from '../sections/DestinationsRow';
import ContactFooter from '../sections/ContactFooter';

export default function DestinationsPage() {
    return (
        <div className="pt-[72px]">
            {/* Compact Page Hero */}
            <div className="bg-navy border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                    <div className="flex flex-col items-center text-center gap-3">
                        <span className="micro-label text-gold">Explore the World</span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
                            Study <span className="text-gradient-gold">Destinations</span>
                        </h1>
                        <p className="text-white/60 text-base max-w-xl">
                            Discover top countries for international education. Compare programs,
                            universities, and everything you need to make the right choice.
                        </p>
                    </div>
                </div>
            </div>
            <DestinationsRow showHeader={false} />
            <ContactFooter />
        </div>
    );
}
