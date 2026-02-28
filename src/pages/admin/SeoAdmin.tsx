import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { toast } from 'sonner';

export default function SeoAdmin() {
    const { seo, updateSeo } = useData();
    const [formData, setFormData] = useState({
        title: seo.title || '',
        description: seo.description || '',
        keywords: seo.keywords || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateSeo(formData);
        toast('SEO Settings Saved', {
            description: "Changes will propagate across the site.",
            action: {
                label: 'Close',
                onClick: () => console.log('Toast closed'),
            },
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-white tracking-tight">SEO Management</h1>
                    <p className="text-white/50 mt-1">Optimize how your website appears in search engines.</p>
                </div>
            </div>

            <div className="bg-navy-light/40 border border-white/10 rounded-2xl p-8 lg:p-12 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] pointer-events-none group-hover:bg-gold/10 transition-colors" />
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-white/70 mb-2">
                            Website Title (Meta Title)
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all text-base font-semibold"
                            placeholder="e.g. World Passport - Study Abroad"
                        />
                        <p className="text-white/30 text-[11px] mt-2 font-medium tracking-wide">RECOMMENDED: Under 60 characters.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white/70 mb-2">
                            Meta Description
                        </label>
                        <textarea
                            required
                            rows={4}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all text-sm leading-relaxed"
                            placeholder="Enter a brief summary of your website..."
                        />
                        <p className="text-white/30 text-[11px] mt-2 font-medium tracking-wide">RECOMMENDED: 150-160 characters.</p>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-white/70 mb-2">
                            Keywords
                        </label>
                        <input
                            type="text"
                            required
                            value={formData.keywords}
                            onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                            className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/20 transition-all font-mono text-sm"
                            placeholder="e.g. study abroad, international education, visa"
                        />
                        <p className="text-white/30 text-[11px] mt-2 font-medium tracking-wide">Comma-separated list of focus keywords.</p>
                    </div>

                    <div className="flex justify-end pt-6">
                        <button
                            type="submit"
                            className="px-10 py-3.5 bg-gold text-navy font-bold rounded-xl hover:bg-gold-light transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-gold/10"
                        >
                            Update Global SEO
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
