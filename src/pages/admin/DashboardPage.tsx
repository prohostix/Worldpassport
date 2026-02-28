import { useData } from '../../context/DataContext';
import { MapPin, GraduationCap, Briefcase, FileText, Users, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
    const { destinations, programs, services, blogs, contacts } = useData();

    const stats = [
        { label: 'Destinations', value: destinations.length, icon: MapPin, href: '/admin/destinations', color: 'text-gold' },
        { label: 'Programs', value: programs.length, icon: GraduationCap, href: '/admin/programs', color: 'text-blue-400' },
        { label: 'Services', value: services.length, icon: Briefcase, href: '/admin/services', color: 'text-emerald-400' },
        { label: 'Blog Posts', value: blogs.length, icon: FileText, href: '/admin/blog', color: 'text-purple-400' },
        { label: 'Contacts', value: contacts.length, icon: Users, href: '/admin/contacts', color: 'text-rose-400' },
    ];

    return (
        <div className="space-y-10">
            <div>
                <h1 className="text-3xl lg:text-4xl font-heading font-bold text-white tracking-tight">System Overview</h1>
                <p className="text-white/40 mt-1 font-medium">Real-time status of your website content.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
                {stats.map((stat) => (
                    <Link
                        key={stat.label}
                        to={stat.href}
                        className="bg-navy-light/20 border border-white/10 rounded-2xl p-8 hover:bg-navy-light/40 transition-all duration-300 group flex flex-col items-center text-center relative overflow-hidden"
                    >
                        {/* Decorative Background Glow */}
                        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-gold/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                        <div className={`w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/5 group-hover:border-white/20 transition-all duration-300 group-hover:scale-110 shadow-xl shadow-black/20`}>
                            <stat.icon className={`w-6 h-6 ${stat.color} transition-colors`} />
                        </div>
                        <div className="text-4xl font-extrabold text-white mb-2 tracking-tighter group-hover:text-gold transition-colors">{stat.value}</div>
                        <div className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">{stat.label}</div>
                    </Link>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-gold/10 to-transparent border border-white/10 rounded-3xl p-8 flex flex-col justify-center min-h-[250px] relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-heading font-bold text-white mb-3">Welcome, Administrator</h3>
                        <p className="text-white/60 max-w-sm leading-relaxed mb-6">
                            You currently have full control over the website's content. Use the sidebar to update programs, destinations, or manage user inquiries.
                        </p>
                        <div className="flex gap-4 font-bold text-xs">
                            <span className="flex items-center gap-2 text-gold"><span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" /> Live Status: Online</span>
                        </div>
                    </div>
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <Globe className="w-48 h-48 text-gold" />
                    </div>
                </div>

                <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 flex flex-col justify-center min-h-[250px]">
                    <h3 className="text-xl font-heading font-bold text-white mb-6">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <Link to="/admin/blog" className="px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white/70 text-sm font-bold hover:bg-gold/10 hover:text-gold hover:border-gold/30 transition-all text-center">New Blog Article</Link>
                        <Link to="/admin/seo" className="px-5 py-4 bg-white/5 border border-white/10 rounded-2xl text-white/70 text-sm font-bold hover:bg-gold/10 hover:text-gold hover:border-gold/30 transition-all text-center">Search Settings</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
