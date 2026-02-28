import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

export default function CountriesMosaic() {
  const { destinations } = useData();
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
      gsap.fromTo(
        title,
        { y: 40, opacity: 0 },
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

      tiles.forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { scale: 0.95, opacity: 0, y: 30 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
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
      {/* World map background */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M150,200 Q200,150 300,180 T500,150 T700,180 T850,200"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-white"
          />
          <circle cx="200" cy="180" r="3" className="fill-white" />
          <circle cx="500" cy="150" r="3" className="fill-white" />
          <circle cx="800" cy="200" r="3" className="fill-white" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Mosaic Grid */}
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-4 min-h-[50vh] lg:min-h-[70vh] items-center">
            {/* Title Block - Centered */}
            <div
              ref={titleRef}
              className="col-span-2 lg:col-span-2 lg:col-start-2 row-span-2 flex flex-col items-center justify-center text-center p-6 lg:p-8 z-20"
            >
              <span className="micro-label text-gold mb-4">
                Global Destinations
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 leading-tight">
                Explore Global
                <br />
                <span className="text-gradient-gold">Study Destinations</span>
              </h2>
              <p className="text-white/60 text-sm lg:text-base max-w-md mb-6 leading-relaxed">
                Personalized counseling and support to help students thrive in
                international education journeys.
              </p>
              <Link
                to="/destinations"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium group"
              >
                View All Countries
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Country Tiles */}
            {destinations.map((country, index) => (
              <div
                key={country.id}
                ref={(el) => { tilesRef.current[index] = el; }}
                className={`relative overflow-hidden rounded-lg border border-white/10 group cursor-pointer ${index < 2
                  ? 'col-span-1 row-span-1 h-32 lg:h-40'
                  : index < 4
                    ? 'col-span-1 row-span-1 h-40 lg:h-48'
                    : 'col-span-1 row-span-1 h-32 lg:h-36'
                  }`}
              >
                <img
                  src={country.image}
                  alt={country.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
                <div className="absolute bottom-3 left-3 flex items-center gap-2">
                  <span className="text-white font-heading font-bold text-sm lg:text-base">
                    {country.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
