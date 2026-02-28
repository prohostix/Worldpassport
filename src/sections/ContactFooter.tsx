import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';
import { useData } from '../context/DataContext';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Programs', href: '/programs' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

const programs = [
  'Undergraduate Programs',
  'Postgraduate Programs',
  'Doctoral Programs',
  'Diploma & Foundation',
  'Professional Programs',
];

export default function ContactFooter() {
  const { addContact } = useData();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  useEffect(() => {
    const section = sectionRef.current;
    const left = leftRef.current;
    const right = rightRef.current;
    const footer = footerRef.current;

    if (!section || !left || !right || !footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        left,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        right,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        footer,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    addContact(formData);
    toast.success('Message Sent Successfully!', {
      description: "We've received your enquiry and will get back to you shortly.",
    });
    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-navy-light py-20 lg:py-24 overflow-hidden"
    >
      <div className="w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Contact Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-16 lg:mb-20">
            {/* Left - Contact Info */}
            <div ref={leftRef} className="space-y-8">
              <div>
                <span className="micro-label text-gold mb-4 block">
                  Get In Touch
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-4">
                  Start Your{' '}
                  <span className="text-gradient-gold">Journey</span>
                </h2>
                <p className="text-white/60 text-base lg:text-lg">
                  Tell us what you are aiming for. We will map the steps to get
                  you there.
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">Address</div>
                    <div className="text-white/60 text-sm">
                      Kandamkulathy Towers, Ernakulam, Kerala – 682011
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">Phone</div>
                    <a
                      href="tel:+919205031277"
                      className="text-white/60 text-sm hover:text-gold transition-colors"
                    >
                      +91 92050 31277
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <div className="text-white font-medium mb-1">Email</div>
                    <a
                      href="mailto:bm@worldpassport.in"
                      className="text-white/60 text-sm hover:text-gold transition-colors"
                    >
                      bm@worldpassport.in
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <div className="text-white font-medium mb-4">Follow Us</div>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, href: '#' },
                    { icon: Instagram, href: '#' },
                    { icon: Linkedin, href: '#' },
                    { icon: Twitter, href: '#' },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/60 hover:bg-gold/20 hover:text-gold hover:border-gold/30 transition-all"
                    >
                      <social.icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Contact Form */}
            <div ref={rightRef}>
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 border border-white/10 rounded-xl p-6 lg:p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-white/80 text-sm mb-2 block">
                      Full Name
                    </label>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-gold focus:ring-gold/20"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-white/80 text-sm mb-2 block">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-gold focus:ring-gold/20"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-white/80 text-sm mb-2 block">
                    Phone Number
                  </label>
                  <Input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-gold focus:ring-gold/20"
                    required
                  />
                </div>

                <div>
                  <label className="text-white/80 text-sm mb-2 block">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us about your study abroad goals..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-gold focus:ring-gold/20 min-h-[120px] resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <div
            ref={footerRef}
            className="border-t border-white/10 pt-8 lg:pt-10"
          >
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8">
              {/* Brand */}
              <div className="sm:col-span-2 lg:col-span-1">
                <a href="#" className="inline-block mb-4">
                  <span className="text-2xl font-heading font-bold text-white">
                    World<span className="text-gold">Passport</span>
                  </span>
                </a>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Guiding Dreams, Building Careers. Trusted guidance, global
                  partnerships, and complete support for your study abroad
                  journey.
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <div className="text-white font-medium mb-4">Quick Links</div>
                <ul className="space-y-2">
                  {quickLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-white/60 text-sm hover:text-gold transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Programs */}
              <div>
                <div className="text-white font-medium mb-4">Programs</div>
                <ul className="space-y-2">
                  {programs.map((program) => (
                    <li key={program}>
                      <Link
                        to="/programs"
                        className="text-white/60 text-sm hover:text-gold transition-colors"
                      >
                        {program}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <div className="text-white font-medium mb-4">Contact</div>
                <ul className="space-y-2">
                  <li className="text-white/60 text-sm">
                    Kandamkulathy Towers
                  </li>
                  <li className="text-white/60 text-sm">Ernakulam, Kerala</li>
                  <li>
                    <a
                      href="tel:+919205031277"
                      className="text-white/60 text-sm hover:text-gold transition-colors"
                    >
                      +91 92050 31277
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:bm@worldpassport.in"
                      className="text-white/60 text-sm hover:text-gold transition-colors"
                    >
                      bm@worldpassport.in
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5">
              <div className="text-white/50 text-sm">
                © 2026 World Passport. All rights reserved.
              </div>
              <div className="flex gap-6">
                <a
                  href="#"
                  className="text-white/50 text-sm hover:text-gold transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-white/50 text-sm hover:text-gold transition-colors"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
