import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

export default function ServicesMosaic({ showHeader = true }: { showHeader?: boolean }) {
  const { services } = useData();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tiles = tilesRef.current.filter(Boolean);

    if (!section || !title || tiles.length === 0) return;

    const ctx = gsap.context(() => {
      // Entrance animations only
      if (showHeader && title) {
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
      }

      tiles.forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: i * 0.1,
            scrollTrigger: {
              trigger: tile,
              start: 'top 90%',
              once: true,
            }
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy overflow-hidden py-24 lg:py-32"
    >
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Title Block */}
          {showHeader && (
            <div ref={titleRef} className="text-center mb-10 lg:mb-14">
              <span className="micro-label text-gold mb-4 block">
                Our Services
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
                Comprehensive{' '}
                <span className="text-gradient-gold">Services</span>
              </h2>
              <p className="text-white/60 text-base lg:text-lg max-w-2xl mx-auto">
                From counseling to visa to pre-departure—we handle the complexity.
              </p>
            </div>
          )}

          {/* Services Mosaic */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
            {services.map((service, index) => {
              // @ts-expect-error: Icons object can be indexed with string
              const IconComponent = Icons[service.iconName] || Icons.Briefcase;

              return (
                <div
                  key={service.id}
                  ref={(el) => { tilesRef.current[index] = el; }}
                  className={`group relative overflow-hidden rounded-xl border border-white/10 cursor-pointer ${index === 0 || index === 5
                    ? 'sm:col-span-2 lg:col-span-1 h-48 lg:h-52'
                    : 'h-44 lg:h-48'
                    }`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-gold/20 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-gold" />
                      </div>
                      <h3 className="text-base lg:text-lg font-heading font-bold text-white group-hover:text-gold transition-colors">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-white/60 text-xs lg:text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="text-center mt-8 lg:mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium group"
            >
              View All Services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
