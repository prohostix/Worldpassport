import ContactFooter from '../sections/ContactFooter';

export default function ContactPage() {
    return (
        <div className="pt-[72px]">
            {/* Compact Page Hero */}
            <div className="bg-navy border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                    <div className="flex flex-col items-center text-center gap-3">
                        <span className="micro-label text-gold">We're Here to Help</span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
                            Get in <span className="text-gradient-gold">Touch</span>
                        </h1>
                        <p className="text-white/60 text-base max-w-xl">
                            Ready to start your study abroad journey? Reach out to our expert counselors
                            and we'll map out the perfect plan for you.
                        </p>
                    </div>
                </div>
            </div>
            <ContactFooter />
        </div>
    );
}
