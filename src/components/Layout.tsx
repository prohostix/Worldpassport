import { useEffect, type ReactNode } from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useData } from '../context/DataContext';
import { Helmet } from 'react-helmet-async';

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const { pathname } = useLocation();
    const { seo } = useData();

    useEffect(() => {
        // Refresh ScrollTrigger after the new page mounts and layout settles.
        // This is essential for GSAP scroll-triggered animations to work correctly
        // on SPA navigation — without it, sections start invisible and never animate in.
        const timer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 100);

        return () => clearTimeout(timer);
    }, [pathname]);



    return (
        <div className="relative bg-navy">
            {seo && (
                <Helmet>
                    <title>{seo.title || 'World Passport'}</title>
                    <meta name="description" content={seo.description || ''} />
                    <meta name="keywords" content={seo.keywords || ''} />
                </Helmet>
            )}

            {/* Noise overlay */}
            <div className="noise-overlay" />

            <Navbar />

            <main className="relative">
                {children}
            </main>
        </div>
    );
}
