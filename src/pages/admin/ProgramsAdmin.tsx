import { useState } from 'react';
import { useData, type Program } from '../../context/DataContext';
import { Pencil, Trash2, Plus, X } from 'lucide-react';
import * as Icons from 'lucide-react';

export default function ProgramsAdmin() {
    const { programs, addProgram, updateProgram, deleteProgram } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ title: '', description: '', image: '', iconName: 'GraduationCap' });

    const handleOpenModal = (prog?: Program) => {
        if (prog) {
            setEditingId(prog.id);
            setFormData({ title: prog.title, description: prog.description, image: prog.image, iconName: prog.iconName });
        } else {
            setEditingId(null);
            setFormData({ title: '', description: '', image: '', iconName: 'GraduationCap' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            updateProgram(editingId, formData);
        } else {
            addProgram(formData);
        }
        setIsModalOpen(false);
    };

    const renderIcon = (iconName: string) => {
        // @ts-expect-error: Icons object can be indexed with string
        const IconComponent = Icons[iconName] || Icons.HelpCircle;
        return <IconComponent className="w-5 h-5 text-gold" />;
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Academic Programs</h1>
                    <p className="text-white/50 mt-1">Configure the educational offerings shown on the site.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-gold text-navy px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold-light transition-all duration-200 shadow-lg shadow-gold/10"
                >
                    <Plus className="w-5 h-5" /> Add Program
                </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-white/80 border-collapse">
                    <thead className="bg-white/[0.03] uppercase text-[10px] tracking-[0.1em] font-bold text-white/40 border-b border-white/10">
                        <tr>
                            <th className="px-8 py-5">Icon & Title</th>
                            <th className="px-8 py-5">Description</th>
                            <th className="px-8 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05]">
                        {programs.map((prog) => (
                            <tr key={prog.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center shrink-0 border border-gold/20 shadow-[0_0_15px_rgba(212,175,55,0.05)] group-hover:scale-105 transition-transform">
                                            {renderIcon(prog.iconName)}
                                        </div>
                                        <span className="font-bold text-white text-base tracking-tight">{prog.title}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <p className="line-clamp-2 max-w-sm text-white/50 text-sm leading-relaxed">{prog.description}</p>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <button
                                            onClick={() => handleOpenModal(prog)}
                                            className="text-white/40 hover:text-gold p-2.5 rounded-lg hover:bg-gold/5 transition-all"
                                            title="Edit"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => deleteProgram(prog.id)}
                                            className="text-white/40 hover:text-red-400 p-2.5 rounded-lg hover:bg-red-400/5 transition-all"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {programs.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-6 py-8 text-center text-white/50">No programs found. Add one above.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-navy border border-white/10 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl">
                        <div className="flex justify-between items-center p-6 border-b border-white/10">
                            <h3 className="text-xl font-heading font-bold text-white">
                                {editingId ? 'Edit Program' : 'Add Program'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Title</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Description</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold resize-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1">Image URL</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1">Icon Name (Lucide)</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.iconName}
                                        onChange={(e) => setFormData({ ...formData, iconName: e.target.value })}
                                        placeholder="e.g. GraduationCap"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                    />
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2 rounded-lg text-white/70 hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-gold text-navy px-4 py-2 rounded-lg font-semibold hover:bg-gold-light transition-colors"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
