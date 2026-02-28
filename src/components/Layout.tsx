import { useEffect, type ReactNode } from 'react';
import Navbar from './Navbar';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useData } from '../context/DataContext';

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

    useEffect(() => {
        if (!seo) return;
        document.title = seo.title || 'World Passport';

        let metaDesc = document.querySelector('meta[name="description"]');
        if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.setAttribute('name', 'description');
            document.head.appendChild(metaDesc);
        }
        metaDesc.setAttribute('content', seo.description || '');

        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
            metaKeywords = document.createElement('meta');
            metaKeywords.setAttribute('name', 'keywords');
            document.head.appendChild(metaKeywords);
        }
        metaKeywords.setAttribute('content', seo.keywords || '');
    }, [seo]);

    return (
        <div className="relative bg-navy">
            {/* Noise overlay */}
            <div className="noise-overlay" />

            <Navbar />

            <main className="relative">
                {children}
            </main>
        </div>
    );
}
