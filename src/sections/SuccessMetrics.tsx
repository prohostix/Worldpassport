import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Globe, MapPin, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: Building2, value: 15, suffix: '+', label: 'Partner Universities' },
  { icon: Globe, value: 10, suffix: '+', label: 'Countries' },
  { icon: MapPin, value: 5, suffix: '+', label: 'Branches' },
  { icon: Users, value: 357, suffix: '+', label: 'Global Admissions' },
];

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(
          { val: 0 },
          {
            val: value,
            duration: 2,
            ease: 'power2.out',
            onUpdate: function () {
              setDisplayValue(Math.floor(this.targets()[0].val));
            },
          }
        );
      },
      once: true,
    });

    return () => trigger.kill();
  }, [value]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function SuccessMetrics() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const content = contentRef.current;
    const statsEl = statsRef.current;

    if (!section || !bg || !content || !statsEl) return;

    const ctx = gsap.context(() => {
      // Entrance animations only
      gsap.fromTo(
        content.querySelectorAll('.animate-item'),
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          scrollTrigger: {
            trigger: content,
            start: 'top 85%',
            once: true,
          }
        }
      );

      gsap.fromTo(
        statsEl.querySelectorAll('.stat-card'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          scrollTrigger: {
            trigger: statsEl,
            start: 'top 90%',
            once: true,
          }
        }
      );

      gsap.to(bg, {
        opacity: 0.15,
        duration: 1.5,
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy overflow-hidden py-24 lg:py-32 flex flex-col justify-center"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/stats-campus.jpg"
          alt="Campus"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div ref={contentRef} className="space-y-6">
              <div className="animate-item">
                <span className="micro-label text-gold">Success Track Record</span>
              </div>

              <h2 className="animate-item text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white leading-tight">
                Proven Success
                <br />
                <span className="text-gradient-gold">Across Borders</span>
              </h2>

              <p className="animate-item text-white/70 text-base lg:text-lg leading-relaxed max-w-lg">
                We measure success by admissions, visas, and career starts. Our
                numbers speak for themselves—hundreds of students have achieved
                their dreams of studying abroad with our guidance.
              </p>

              <div className="animate-item flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/70 text-sm">
                  Trusted Guidance
                </span>
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/70 text-sm">
                  End-to-End Support
                </span>
                <span className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/70 text-sm">
                  Global Network
                </span>
              </div>
            </div>

            {/* Right Stats */}
            <div ref={statsRef} className="space-y-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="stat-card bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 sm:p-5 lg:p-6 flex items-center gap-4 sm:gap-5"
                >
                  <div className="w-14 h-14 bg-gold/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-7 h-7 text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="text-3xl lg:text-4xl font-heading font-bold text-white">
                      <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
