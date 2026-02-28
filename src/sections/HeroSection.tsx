import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Globe, GraduationCap, Users, FileCheck, Plane, Home, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const leftPanel = leftPanelRef.current;
    const rightPanel = rightPanelRef.current;
    const stats = statsRef.current;
    const diagram = diagramRef.current;

    if (!section || !bg || !leftPanel || !rightPanel || !stats || !diagram) return;

    const ctx = gsap.context(() => {
      // Initial load animation
      const loadTl = gsap.timeline();

      loadTl
        .fromTo(
          bg,
          { scale: 1.08, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }
        )
        .fromTo(
          leftPanel.querySelectorAll('.animate-item'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power2.out' },
          '-=0.6'
        )
        .fromTo(
          rightPanel.querySelectorAll('.animate-item'),
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo(
          diagram.querySelectorAll('.diagram-step'),
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, stagger: 0.12, duration: 0.6, ease: 'back.out(1.4)' },
          '-=0.4'
        )
        .fromTo(
          diagram.querySelectorAll('.diagram-line'),
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, stagger: 0.12, duration: 0.5, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo(
          stats.querySelectorAll('.stat-item'),
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power2.out' },
          '-=0.4'
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy overflow-hidden pb-24 lg:pb-32"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero-city.jpg"
          alt="City skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/40 to-navy/80" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full pt-20 lg:pt-28 pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Panel */}
            <div ref={leftPanelRef} className="space-y-6 lg:space-y-8">
              <div className="animate-item">
                <span className="micro-label text-gold">Study Abroad</span>
              </div>

              <h1 className="animate-item text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-heading font-bold text-white leading-[0.95] tracking-tight">
                Build Your{' '}
                <span className="text-gradient-gold">Global</span>
                <br />
                Education Dreams
              </h1>

              <p className="animate-item text-base lg:text-lg text-white/70 max-w-xl leading-relaxed">
                Expert guidance and support for a seamless international study
                experience worldwide. We help you navigate every step of your
                journey to academic excellence.
              </p>

              <div className="animate-item flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection('#programs')}
                  className="btn-primary flex items-center justify-center gap-2 group w-full sm:w-auto"
                >
                  Discover More
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => scrollToSection('#contact')}
                  className="px-6 py-3 rounded-[10px] border border-white/20 text-white font-semibold text-sm hover:bg-white/5 transition-all duration-300 w-full sm:w-auto"
                >
                  Book Consultation
                </button>
              </div>
            </div>

            {/* Right Panel */}
            <div ref={rightPanelRef} className="space-y-6 lg:space-y-8 lg:pl-8">
              <div className="animate-item bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-gold" />
                  <span className="text-sm font-medium text-white/80">
                    Global Reach
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-heading font-bold text-white mb-3">
                  Unlock Opportunities Across The Globe
                </h3>
                <p className="text-white/60 text-sm lg:text-base leading-relaxed">
                  Explore top universities, scholarships, and career pathways
                  with trusted study abroad guidance. Your future knows no
                  boundaries.
                </p>
              </div>

              <div className="animate-item bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 lg:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="w-6 h-6 text-gold" />
                  <span className="text-sm font-medium text-white/80">
                    Expert Guidance
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-heading font-bold text-white mb-3">
                  Your Pathway To Global Success
                </h3>
                <p className="text-white/60 text-sm lg:text-base leading-relaxed">
                  Personalized counseling and support to help students thrive in
                  international education journeys.
                </p>
              </div>
            </div>
          </div>

          {/* Journey Diagram Visualization */}
          <div
            ref={diagramRef}
            className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 lg:p-8"
          >
            <div className="text-center mb-8">
              <h3 className="text-xl lg:text-2xl font-heading font-bold text-white mb-2">
                Your Study Abroad <span className="text-gradient-gold">Journey</span>
              </h3>
              <p className="text-white/60 text-sm">
                A seamless pathway from consultation to graduation
              </p>
            </div>

            {/* Diagram Steps */}
            <div className="relative">
              {/* Desktop View - Horizontal Flow */}
              <div className="hidden lg:flex items-center justify-between gap-4">
                {[
                  { icon: Users, label: 'Consultation', desc: 'Expert guidance' },
                  { icon: FileCheck, label: 'Application', desc: 'Document prep' },
                  { icon: Award, label: 'Admission', desc: 'University offer' },
                  { icon: Plane, label: 'Visa', desc: 'Travel ready' },
                  { icon: Home, label: 'Arrival', desc: 'Settle in' },
                  { icon: GraduationCap, label: 'Success', desc: 'Graduate' },
                ].map((step, index, array) => (
                  <div key={index} className="flex items-center flex-1">
                    <div className="diagram-step flex flex-col items-center text-center flex-1">
                      <div className="w-16 h-16 bg-gold/20 rounded-xl flex items-center justify-center mb-3 group-hover:bg-gold/30 transition-colors">
                        <step.icon className="w-8 h-8 text-gold" />
                      </div>
                      <div className="text-white font-semibold text-sm mb-1">
                        {step.label}
                      </div>
                      <div className="text-white/50 text-xs">
                        {step.desc}
                      </div>
                    </div>
                    {index < array.length - 1 && (
                      <div className="diagram-line flex-shrink-0 mx-2">
                        <div className="w-12 h-0.5 bg-gradient-to-r from-gold/60 to-gold/20" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Mobile View - Vertical Flow */}
              <div className="lg:hidden space-y-4">
                {[
                  { icon: Users, label: 'Consultation', desc: 'Expert guidance' },
                  { icon: FileCheck, label: 'Application', desc: 'Document prep' },
                  { icon: Award, label: 'Admission', desc: 'University offer' },
                  { icon: Plane, label: 'Visa', desc: 'Travel ready' },
                  { icon: Home, label: 'Arrival', desc: 'Settle in' },
                  { icon: GraduationCap, label: 'Success', desc: 'Graduate' },
                ].map((step, index, array) => (
                  <div key={index}>
                    <div className="diagram-step flex items-center gap-4 bg-white/5 rounded-lg p-4">
                      <div className="w-14 h-14 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <step.icon className="w-7 h-7 text-gold" />
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-semibold text-sm mb-0.5">
                          {step.label}
                        </div>
                        <div className="text-white/50 text-xs">
                          {step.desc}
                        </div>
                      </div>
                      <div className="text-gold font-bold text-lg">
                        {index + 1}
                      </div>
                    </div>
                    {index < array.length - 1 && (
                      <div className="diagram-line flex justify-center py-2">
                        <div className="w-0.5 h-6 bg-gradient-to-b from-gold/60 to-gold/20" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Bar */}
          <div
            ref={statsRef}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6"
          >
            {[
              { icon: Users, value: '15+', label: 'Partner Universities' },
              { icon: Globe, value: '10+', label: 'Countries' },
              { icon: GraduationCap, value: '357+', label: 'Global Admissions' },
              { icon: Users, value: '98%', label: 'Success Rate' },
            ].map((stat, index) => (
              <div
                key={index}
                className="stat-item bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4 lg:p-6 text-center"
              >
                <stat.icon className="w-5 h-5 lg:w-6 lg:h-6 text-gold mx-auto mb-2" />
                <div className="text-2xl lg:text-3xl font-heading font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-xs lg:text-sm text-white/60 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical Divider (desktop only) */}
      <div className="hidden lg:block absolute left-1/2 top-1/4 bottom-1/4 w-px bg-white/10 z-10" />
    </section>
  );
}
