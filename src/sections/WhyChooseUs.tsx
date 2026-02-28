import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Globe, Users, FileCheck, Wallet, Plane, HeadphonesIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const reasons = [
  { icon: Globe, title: 'Global Partnerships', description: '150+ university partners worldwide' },
  { icon: Users, title: 'Expert Counselors', description: 'Personalized guidance at every step' },
  { icon: FileCheck, title: 'Visa Assistance', description: '98% visa success rate' },
  { icon: Wallet, title: 'Scholarship Support', description: 'Access to exclusive funding options' },
  { icon: Plane, title: 'Pre-Departure', description: 'Complete travel preparation' },
  { icon: HeadphonesIcon, title: '24/7 Support', description: 'Always there when you need us' },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !title || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Entrance animations only
      gsap.fromTo(
        title,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            once: true,
          }
        }
      );

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy overflow-hidden py-24 lg:py-32"
    >
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Title Block */}
          <div ref={titleRef} className="text-center mb-10 lg:mb-14">
            <span className="micro-label text-gold mb-4 block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
              The Right Choice{' '}
              <span className="text-gradient-gold">Abroad</span>
            </h2>
            <p className="text-white/60 text-base lg:text-lg max-w-2xl mx-auto">
              Global university partnerships. End-to-end support. Transparent
              guidance.
            </p>
          </div>

          {/* Reasons Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="group relative bg-white/5 border border-white/10 rounded-xl p-5 lg:p-6 hover:bg-white/10 transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-gold/30 transition-colors">
                  <reason.icon className="w-6 h-6 text-gold" />
                </div>
                <h3 className="text-base lg:text-lg font-heading font-bold text-white mb-2 group-hover:text-gold transition-colors">
                  {reason.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{reason.description}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-8 lg:mt-10">
            <button
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium group"
            >
              See How It Works
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
