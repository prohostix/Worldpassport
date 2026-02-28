import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

export default function BlogGrid({ showHeader = true }: { showHeader?: boolean }) {
  const { blogs } = useData();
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
            duration: 0.8,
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
          { y: 60, opacity: 0 },
          {
            y: 0,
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
      });
    }, section);

    return () => ctx.revert();
  }, [showHeader, blogs]);

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="relative bg-navy py-12 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        {showHeader && (
          <div ref={headerRef} className="mb-12 lg:mb-16">
            <span className="micro-label text-gold mb-4 block">Blog</span>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
              <div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
                  Insights &{' '}
                  <span className="text-gradient-gold">Guides</span>
                </h2>
                <p className="text-white/60 text-base lg:text-lg max-w-xl">
                  Stay updated with the latest tips, guides, and insights for
                  your study abroad journey.
                </p>
              </div>
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors text-sm font-medium group"
              >
                View All Articles
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {blogs.map((blog, index) => (
            <article
              key={blog.id}
              ref={(el) => { cardsRef.current[index] = el as unknown as HTMLDivElement; }}
              className="group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden card-hover flex flex-col h-full"
            >
              <div className="relative h-48 lg:h-56 overflow-hidden shrink-0">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-navy/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-gold border border-white/10">
                  {blog.category}
                </div>
              </div>

              <div className="p-6 lg:p-8 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-white/40 text-sm mb-4">
                  <Calendar className="w-4 h-4" />
                  <span>{blog.date}</span>
                </div>

                <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-gold transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                  {blog.excerpt}
                </p>

                <div className="mt-auto">
                  <button
                    onClick={scrollToContact}
                    className="flex items-center gap-2 text-gold font-medium text-sm group/btn hover:text-gold-light transition-colors"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
