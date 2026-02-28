import { useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Link, useLocation } from 'react-router-dom';
import { useData } from '../context/DataContext';

const navLinks = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Programs', href: '/programs' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();
  const { isAuthenticated } = useData();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-[10001] w-full bg-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 h-full py-2"
          >
            <img
              src="/images/logo.png"
              alt="World Passport Logo"
              className="h-full object-contain max-h-12 lg:max-h-16 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-300 ${pathname === link.href ? 'text-gold' : 'text-white/70 hover:text-white'
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={isAuthenticated ? "/admin" : "/login"}
              className={`text-sm font-medium transition-colors duration-300 ${pathname === '/admin' || pathname === '/login' ? 'text-gold' : 'text-white/70 hover:text-white'
                }`}
            >
              {isAuthenticated ? 'Dashboard' : 'Login'}
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+919205031277"
              className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+91 92050 31277</span>
            </a>
            <Link
              to="/contact"
              className="btn-primary flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Book a Call
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <button className="p-2 text-white">
                <Menu className="w-6 h-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[300px] max-w-[80vw] bg-navy border-l border-white/10 p-6 z-[10002]"
            >
              <div className="flex flex-col h-full pt-8">
                <div className="flex items-center justify-between mb-8">
                  <Link
                    to="/"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center"
                  >
                    <img
                      src="/images/logo.png"
                      alt="World Passport Logo"
                      className="h-10 w-auto object-contain"
                    />
                  </Link>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      to={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium transition-colors py-2 border-b border-white/5 ${pathname === link.href ? 'text-gold' : 'text-white/70 hover:text-white'
                        }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    to={isAuthenticated ? "/admin" : "/login"}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors py-2 border-b border-white/5 ${pathname === '/admin' || pathname === '/login' ? 'text-gold' : 'text-white/70 hover:text-white'
                      }`}
                  >
                    {isAuthenticated ? 'Dashboard' : 'Login'}
                  </Link>
                </nav>
                <div className="mt-auto pb-8">
                  <a
                    href="tel:+919205031277"
                    className="flex items-center gap-2 text-sm text-white/70 mb-4"
                  >
                    <Phone className="w-4 h-4" />
                    <span>+91 92050 31277</span>
                  </a>
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    Book a Call
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

