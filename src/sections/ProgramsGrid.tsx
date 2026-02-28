import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

export default function ProgramsGrid({ showHeader = true }: { showHeader?: boolean }) {
  const { programs } = useData();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Header animation
      if (showHeader && header) {
        gsap.fromTo(
          header,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 95%',
              once: true,
            },
          }
        );
      }

      // Cards animation
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 80, scale: 0.96, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.7,
            delay: index * 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 100%',
              once: true,
            },
          }
        );

        // Parallax for card image
        const img = card?.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { y: -15 },
            {
              y: 15,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [showHeader, programs]);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="programs"
      className="relative bg-navy py-12 lg:py-20 overflow-hidden"
    >
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Header */}
          {showHeader && (
            <div ref={headerRef} className="text-center mb-12 lg:mb-16">
              <span className="micro-label text-gold mb-4 block">
                Our Programs
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
                Creating Great{' '}
                <span className="text-gradient-gold">Opportunities</span>
              </h2>
              <p className="text-white/60 text-base lg:text-lg max-w-2xl mx-auto">
                Programs built for real career outcomes. Choose your path to
                global success.
              </p>
            </div>
          )}

          {/* Programs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {/* Program Cards */}
            {programs.map((program, index) => {
              // @ts-expect-error: Icons object can be indexed with string
              const IconComponent = Icons[program.iconName] || Icons.GraduationCap;

              return (
                <div
                  key={program.id}
                  ref={(el) => { cardsRef.current[index] = el; }}
                  className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300"
                >
                  <div className="absolute inset-0 z-0">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/90 to-navy/50" />
                  </div>
                  <div className="relative z-10 p-6 sm:p-8 lg:p-10 h-full flex flex-col">
                    <div className="w-14 h-14 bg-gold/20 rounded-xl flex items-center justify-center mb-6 lg:mb-8 group-hover:bg-gold/30 transition-colors group-hover:scale-110 duration-300">
                      <IconComponent className="w-7 h-7 text-gold" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-3 lg:mb-4 pr-12">
                      {program.title}
                    </h3>
                    <p className="text-white/60 text-sm lg:text-base leading-relaxed mb-8 flex-1">
                      {program.description}
                    </p>
                    <div className="mt-auto">
                      <button
                        onClick={scrollToContact}
                        className="flex items-center gap-2 text-gold font-medium text-sm group/btn hover:text-gold-light transition-colors"
                      >
                        Explore Program
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
