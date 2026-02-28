import ProgramsGrid from '../sections/ProgramsGrid';
import ContactFooter from '../sections/ContactFooter';

export default function ProgramsPage() {
    return (
        <div className="pt-[72px]">
            {/* Compact Page Hero */}
            <div className="bg-navy border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
                    <div className="flex flex-col items-center text-center gap-3">
                        <span className="micro-label text-gold">Your Path to Success</span>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white">
                            Academic <span className="text-gradient-gold">Programs</span>
                        </h1>
                        <p className="text-white/60 text-base max-w-xl">
                            From undergraduate to doctoral, we connect you with programs that align with
                            your career ambitions and academic goals.
                        </p>
                    </div>
                </div>
            </div>
            <ProgramsGrid showHeader={false} />
            <ContactFooter />
        </div>
    );
}
