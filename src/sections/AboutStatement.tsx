import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Award, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  'Global University Partnerships',
  'End-to-End Support',
  'Transparent Guidance',
  'Proven Track Record',
];

export default function AboutStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE: 0% - 30%
      scrollTl
        .fromTo(
          image,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          content.querySelectorAll('.animate-item'),
          { x: '8vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.03, ease: 'none' },
          0.05
        );

      // SETTLE: 30% - 70%

      // EXIT: 70% - 100%
      scrollTl
        .fromTo(
          image,
          { x: 0, opacity: 1 },
          { x: '-55vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          content,
          { x: 0, opacity: 1 },
          { x: '55vw', opacity: 0, ease: 'power2.in' },
          0.7
        );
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
    <div className="about-wrapper">
      <section
        ref={sectionRef}
        className="section-pinned bg-navy overflow-hidden flex flex-col justify-center"
      >
        <div className="relative z-10 w-full">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[70vh]">
              {/* Image Block */}
              <div
                ref={imageRef}
                className="relative h-[300px] lg:h-[500px] rounded-xl overflow-hidden"
              >
                <img
                  src="/images/about-graduate.jpg"
                  alt="Graduate student"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy/30 to-transparent" />

                {/* Floating badge */}
                <div className="absolute bottom-6 left-6 bg-gold/90 backdrop-blur-sm rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <Award className="w-8 h-8 text-navy" />
                    <div>
                      <div className="text-navy font-heading font-bold text-lg">
                        15+
                      </div>
                      <div className="text-navy/80 text-xs">
                        Partner Universities
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content Block */}
              <div ref={contentRef} className="space-y-6 lg:space-y-8 lg:pl-8">
                <div className="animate-item">
                  <span className="micro-label text-gold">About Our Company</span>
                </div>

                <h2 className="animate-item text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
                  World Passport –
                  <br />
                  <span className="text-gradient-gold">
                    Your Gateway to Global Careers
                  </span>
                </h2>

                <p className="animate-item text-white/70 text-base lg:text-lg leading-relaxed">
                  We collaborate with trusted international universities across
                  multiple destinations, offering students globally recognized
                  education and strong career opportunities. Our mission is to make
                  international education accessible to every aspiring student.
                </p>

                <div className="animate-item grid grid-cols-2 gap-3">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-white/80"
                    >
                      <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="animate-item">
                  <button
                    onClick={scrollToContact}
                    className="btn-primary flex items-center gap-2 group"
                  >
                    Learn More About Us
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vertical Divider */}
        <div className="hidden lg:block absolute left-1/2 top-1/4 bottom-1/4 w-px bg-white/10" />
      </section>
    </div>
  );
}

