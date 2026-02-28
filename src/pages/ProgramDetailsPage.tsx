import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { ArrowLeft, ShieldCheck, Clock, BookOpen } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function ProgramDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const { programs } = useData();
    const program = programs.find((p) => p.id === id);

    if (!program) {
        return (
            <div className="min-h-screen bg-navy flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
                    Program Not Found
                </h1>
                <p className="text-white/60 text-lg mb-8 max-w-md">
                    We couldn't find the program you're looking for. It may have been relocated or removed.
                </p>
                <Link to="/programs" className="btn-primary inline-flex items-center gap-2">
                    <ArrowLeft className="w-5 h-5" />
                    Back to All Programs
                </Link>
            </div>
        );
    }

    // @ts-expect-error: Icons object can be indexed with string
    const IconComponent = Icons[program.iconName] || Icons.GraduationCap;

    return (
        <div className="min-h-screen bg-navy pt-24 pb-20">
            {/* Hero Header */}
            <div className="relative h-[40vh] min-h-[400px] w-full mb-16 lg:mb-24">
                <div className="absolute inset-0 z-0">
                    <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/80 to-transparent" />
                </div>

                <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col justify-end pb-12">
                    <Link
                        to="/programs"
                        className="inline-flex items-center gap-2 text-gold hover:text-white transition-colors mb-8 w-fit"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span className="font-medium">Back to Programs</span>
                    </Link>

                    <div className="flex items-center gap-6 mb-6">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20">
                            <IconComponent className="w-8 h-8 text-gold" />
                        </div>
                        <span className="micro-label text-gold">Program Overview</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white max-w-4xl leading-tight">
                        {program.title}
                    </h1>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">

                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                                <BookOpen className="w-6 h-6 text-gold" />
                                About This Program
                            </h2>
                            <div className="prose prose-lg prose-invert max-w-none text-white/70 leading-relaxed">
                                <p className="text-xl leading-relaxed text-white/80 font-medium mb-6">
                                    {program.description}
                                </p>
                                <p>
                                    Our {program.title.toLowerCase()} are structured to provide you with the comprehensive knowledge and practical skills required to excel in today's global landscape. Partnering with world-renowned institutions, we ensure that your educational journey translates directly into real-world career success.
                                </p>
                                <p>
                                    Whether you are looking to build a strong foundational understanding or specialize in advanced research, this pathway offers unparalleled opportunities for personal and professional growth.
                                </p>
                            </div>
                        </section>

                        <section className="bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-12">
                            <h3 className="text-xl font-heading font-bold text-white mb-8">What You Will Gain</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                {[
                                    'Globally recognized qualifications',
                                    'Access to world-class faculty',
                                    'Extensive industry networking',
                                    'Practical, hands-on experience',
                                    'Enhanced career opportunities',
                                    'International perspective'
                                ].map((benefit, i) => (
                                    <div key={i} className="flex items-start gap-4">
                                        <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <ShieldCheck className="w-4 h-4 text-gold" />
                                        </div>
                                        <span className="text-white/80">{benefit}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-32 space-y-8">

                            <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
                                <h3 className="font-heading font-bold text-xl text-white mb-6">Quick Facts</h3>
                                <ul className="space-y-6">
                                    <li className="flex items-center gap-4 text-white/70">
                                        <Clock className="w-6 h-6 text-gold opacity-80" />
                                        <div>
                                            <span className="block text-white font-medium mb-1">Duration</span>
                                            Varies by Institution
                                        </div>
                                    </li>
                                    <li className="flex items-center gap-4 text-white/70">
                                        <Icons.Globe className="w-6 h-6 text-gold opacity-80" />
                                        <div>
                                            <span className="block text-white font-medium mb-1">Locations</span>
                                            Multiple Countries Available
                                        </div>
                                    </li>
                                    <li className="flex items-center gap-4 text-white/70">
                                        <Icons.Award className="w-6 h-6 text-gold opacity-80" />
                                        <div>
                                            <span className="block text-white font-medium mb-1">Certification</span>
                                            Internationally Accredited
                                        </div>
                                    </li>
                                </ul>

                                <hr className="border-white/10 my-8" />

                                <Link to="/contact" className="btn-primary w-full flex justify-center items-center gap-2 group">
                                    Apply Now
                                    <ArrowLeft className="w-4 h-4 rotate-135 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                                </Link>
                                <p className="text-center text-sm text-white/50 mt-4">Speak with an advisor today.</p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
