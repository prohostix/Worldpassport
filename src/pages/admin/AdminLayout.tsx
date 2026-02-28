import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import {
    LayoutDashboard,
    MapPin,
    GraduationCap,
    Briefcase,
    FileText,
    Users,
    Search,
    Menu,
    X,
    LogOut,
    ArrowLeft
} from 'lucide-react';

const sidebarLinks = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { label: 'Destinations', href: '/admin/destinations', icon: MapPin },
    { label: 'Programs', href: '/admin/programs', icon: GraduationCap },
    { label: 'Services', href: '/admin/services', icon: Briefcase },
    { label: 'Blog Posts', href: '/admin/blog', icon: FileText },
    { label: 'Contacts', href: '/admin/contacts', icon: Users },
    { label: 'SEO Management', href: '/admin/seo', icon: Search },
];

export default function AdminLayout() {
    const { pathname } = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const { logout } = useData();

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="min-h-screen bg-navy flex flex-col lg:flex-row relative">
            {/* Mobile Header */}
            <header className="lg:hidden h-16 bg-navy-light/30 border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-50 backdrop-blur-md">
                <span className="text-lg font-heading font-bold text-white">
                    Admin<span className="text-gold">Panel</span>
                </span>
                <button
                    onClick={toggleSidebar}
                    className="p-2 text-white/70 hover:text-white transition-colors"
                >
                    {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </header>

            {/* Overlay for mobile sidebar */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/60 z-[60] lg:hidden backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`
                w-72 bg-navy-light/40 border-r border-white/10 flex flex-col
                fixed inset-y-0 left-0 z-[70] transition-transform duration-300 transform
                lg:relative lg:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="h-20 hidden lg:flex items-center px-8 border-b border-white/10">
                    <span className="text-2xl font-heading font-bold text-white tracking-tight">
                        Admin<span className="text-gold">Panel</span>
                    </span>
                </div>

                <nav className="flex-1 py-10 px-6 space-y-1.5 overflow-y-auto">
                    {sidebarLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                to={link.href}
                                onClick={() => setIsSidebarOpen(false)}
                                className={`flex items-center gap-3.5 px-5 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                                        ? 'bg-gradient-to-r from-gold/20 to-transparent text-gold border-l-2 border-gold shadow-[0_0_15px_rgba(212,175,55,0.1)]'
                                        : 'text-white/50 hover:bg-white/5 hover:text-white'
                                    }`}
                            >
                                <link.icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                                <span className="font-semibold text-sm tracking-wide">{link.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="mt-auto p-4 border-t border-white/10 space-y-2">
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-red-400 hover:bg-red-400/5 transition-all font-medium group"
                    >
                        <LogOut className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                        <span>Logout</span>
                    </button>
                    <Link
                        to="/"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all font-medium group"
                    >
                        <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                        <span>Back to Site</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-screen bg-[#070b15]">
                <header className="h-20 border-b border-white/10 hidden lg:flex items-center justify-between px-10 bg-navy/40 backdrop-blur-sm sticky top-0 z-10">
                    <h2 className="text-lg font-heading font-bold text-white/90 uppercase tracking-widest">
                        World Passport CMS
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/30 flex items-center justify-center">
                            <span className="text-xs font-bold text-gold">A</span>
                        </div>
                    </div>
                </header>
                <div className="flex-1 p-6 lg:p-12 overflow-y-auto">
                    <div className="max-w-6xl mx-auto">
                        <Outlet />
                    </div>
                </div>
            </main>
        </div>
    );
}
