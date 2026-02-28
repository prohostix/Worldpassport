import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Plane, GraduationCap, Wallet, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const destinations = [
  {
    name: 'New Zealand',
    image: '/images/destination-nz.jpg',
    features: [
      'Student Visa & Admission',
      'Scholarship Assistance',
      'Cultural Orientation',
      'Accommodation Support',
    ],
  },
  {
    name: 'Mauritius',
    image: '/images/destination-mauritius.jpg',
    features: [
      'University Admission',
      'Visitor Visa Guidance',
      'Business Visa Support',
      'Skill Development',
    ],
  },
  {
    name: 'Malta',
    image: '/images/destination-malta.jpg',
    features: [
      'Student Visa Support',
      'Work Visa Guidance',
      'Post-Arrival Assistance',
      'Financial Guidance',
    ],
  },
  {
    name: 'Malaysia',
    image: '/images/destination-malaysia.jpg',
    features: [
      'Admission Assistance',
      'Scholarship Support',
      'Internship Opportunities',
      'Pre-Departure Support',
    ],
  },
  {
    name: 'Singapore',
    image: '/images/destination-singapore.jpg',
    features: [
      'University Admission',
      'Student Visa Support',
      'Skill Development',
      'Accommodation Support',
    ],
  },
];

export default function DestinationsRow({ showHeader = true }: { showHeader?: boolean }) {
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
          { y: 40, scale: 0.98, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 100%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [showHeader]);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="relative bg-navy py-12 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        {showHeader && (
          <div ref={headerRef} className="mb-12 lg:mb-16">
            <span className="micro-label text-gold mb-4 block">
              Study Destinations
            </span>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
                  Top Study{' '}
                  <span className="text-gradient-gold">Destinations</span>
                </h2>
                <p className="text-white/60 text-base lg:text-lg max-w-xl">
                  Compare countries and find your perfect fit for international
                  education.
                </p>
              </div>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium group"
              >
                View All Destinations
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
          {destinations.map((destination, index) => (
            <div
              key={destination.name}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden card-hover cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-40 lg:h-48 overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-4 lg:p-5">
                <h3 className="text-lg font-heading font-bold text-white mb-3 group-hover:text-gold transition-colors">
                  {destination.name}
                </h3>
                <ul className="space-y-2">
                  {destination.features.map((feature, fIndex) => (
                    <li
                      key={fIndex}
                      className="flex items-center gap-2 text-white/60 text-xs"
                    >
                      <Check className="w-3 h-3 text-gold flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={scrollToContact}
                  className="mt-4 text-gold text-sm font-medium flex items-center gap-1 group/btn"
                >
                  Contact Us
                  <ArrowRight className="w-3 h-3 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Plane, value: '10+', label: 'Countries' },
            { icon: GraduationCap, value: '15+', label: 'Universities' },
            { icon: Wallet, value: '50+', label: 'Scholarships' },
            { icon: Home, value: '100%', label: 'Support' },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-lg p-4 flex items-center gap-4"
            >
              <div className="w-10 h-10 bg-gold/20 rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-gold" />
              </div>
              <div>
                <div className="text-xl font-heading font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-white/60 text-xs">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
