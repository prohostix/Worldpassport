import BlogGrid from '../sections/BlogGrid';
import ContactFooter from '../sections/ContactFooter';

export default function BlogPage() {
    return (
        <div className="pt-[72px]">
            {/* Compact Page Hero */}
            <div className="bg-navy border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                    <div className="flex flex-col items-center text-center gap-3">
                        <span className="micro-label text-gold">Stay Informed</span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
                            Insights &amp; <span className="text-gradient-gold">Guides</span>
                        </h1>
                        <p className="text-white/60 text-base max-w-xl">
                            Expert tips, country guides, visa updates, and scholarship news to help you
                            navigate your study abroad journey with confidence.
                        </p>
                    </div>
                </div>
            </div>
            <BlogGrid showHeader={false} />
            <ContactFooter />
        </div>
    );
}
