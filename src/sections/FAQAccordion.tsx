import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: 'How do I choose the right country for my studies?',
    answer:
      'Our expert counselors analyze your goals, interests, and budget to recommend the best country, course, and university for your future. We consider factors like career prospects, cost of living, visa requirements, and post-study work opportunities.',
  },
  {
    question: 'Does World Passport help with visa applications?',
    answer:
      'Yes, we provide comprehensive visa assistance including document preparation, application review, interview preparation, and follow-up with embassies. Our 98% visa success rate speaks to our expertise.',
  },
  {
    question: 'Are scholarships available for international students?',
    answer:
      'Absolutely! We help you identify and apply for various scholarships, grants, and financial aid options. Our partnerships with universities often provide exclusive scholarship opportunities for our students.',
  },
  {
    question: 'Will I get support after reaching my study destination?',
    answer:
      'Yes, our support continues even after you arrive. We assist with airport pickup, accommodation setup, bank account opening, local SIM cards, and any other settling-in needs.',
  },
  {
    question: 'Can I work part-time while studying abroad?',
    answer:
      'Most countries allow international students to work part-time during their studies. We provide guidance on work permits, job search strategies, and balancing work with academics.',
  },
  {
    question: 'How long has World Passport been providing services?',
    answer:
      'World Passport has been guiding students for over 5 years, helping hundreds of students achieve their dream of studying abroad. Our experience spans multiple countries and academic programs.',
  },
];

export default function FAQAccordion() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const accordionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const accordion = accordionRef.current;

    if (!section || !header || !accordion) return;

    const ctx = gsap.context(() => {
      // Header animation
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
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Accordion items animation
      const items = accordion.querySelectorAll('[data-accordion-item]');
      gsap.fromTo(
        items,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: accordion,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-navy py-20 lg:py-32 overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="mb-10 lg:mb-14">
          <span className="micro-label text-gold mb-4 block">FAQ</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
            Questions &{' '}
            <span className="text-gradient-gold">Answers</span>
          </h2>
          <p className="text-white/60 text-base lg:text-lg">
            Find answers to the most frequently asked questions by students
            like you.
          </p>
        </div>

        {/* Accordion */}
        <div ref={accordionRef}>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                data-accordion-item
                className="bg-white/5 border border-white/10 rounded-lg px-5 lg:px-6 data-[state=open]:bg-white/[0.07] transition-colors"
              >
                <AccordionTrigger className="text-left text-white hover:text-gold py-4 lg:py-5 text-sm lg:text-base font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/60 text-sm lg:text-base leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
