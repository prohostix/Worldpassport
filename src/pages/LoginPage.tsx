import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useData();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const success = await login(email, password);

        if (success) {
            toast.success('Welcome back, Administrator');
            navigate('/admin');
        } else {
            toast.error('Invalid email or password');
        }
        setIsLoading(false);
    };

    return (
        <div className="min-h-screen bg-navy flex items-center justify-center p-6 relative overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="w-full max-w-md relative z-10">
                <div className="bg-navy-light/30 border border-white/10 p-10 rounded-3xl backdrop-blur-xl shadow-2xl">
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gold/10 rounded-2xl border border-gold/20 mb-6 group hover:scale-105 transition-transform duration-500">
                            <Lock className="w-10 h-10 text-gold group-hover:rotate-12 transition-transform" />
                        </div>
                        <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Admin Login</h1>
                        <p className="text-white/40 mt-2 text-sm font-medium">Access your management console.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-white/60 tracking-wide uppercase ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-gold transition-colors" />
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@worldpassport.com"
                                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-white/60 tracking-wide uppercase ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20 group-focus-within:text-gold transition-colors" />
                                <input
                                    required
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full bg-white/[0.03] border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <button
                            disabled={isLoading}
                            type="submit"
                            className="w-full bg-gold hover:bg-gold-light text-navy font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-gold/10 hover:shadow-gold/20 active:scale-[0.98] disabled:opacity-70"
                        >
                            {isLoading ? (
                                <Loader2 className="w-5 h-5 animate-spin" />
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight className="w-5 h-5" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-10 text-center">
                        <p className="text-white/20 text-xs font-medium tracking-widest uppercase">
                            World Passport CMS v2.0
                        </p>
                    </div>
                </div>

                {/* Back to Home Link */}
                <div className="text-center mt-8">
                    <button
                        onClick={() => navigate('/')}
                        className="text-white/40 hover:text-white transition-colors text-sm font-medium inline-flex items-center gap-2 px-4 py-2 rounded-full hover:bg-white/5"
                    >
                        ← Back to Website
                    </button>
                </div>
            </div>
        </div>
    );
}
