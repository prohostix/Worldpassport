import { useState } from 'react';
import { useData, type Destination } from '../../context/DataContext';
import { Pencil, Trash2, Plus, X } from 'lucide-react';

export default function DestinationsAdmin() {
    const { destinations, addDestination, updateDestination, deleteDestination } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ name: '', image: '', position: 'top-left' });

    const handleOpenModal = (dest?: Destination) => {
        if (dest) {
            setEditingId(dest.id);
            setFormData({ name: dest.name, image: dest.image, position: dest.position });
        } else {
            setEditingId(null);
            setFormData({ name: '', image: '', position: 'top-left' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            updateDestination(editingId, formData);
        } else {
            addDestination(formData);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Destinations</h1>
                    <p className="text-white/50 mt-1">Manage countries and their grid placements.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-gold text-navy px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold-light transition-all duration-200 shadow-lg shadow-gold/10"
                >
                    <Plus className="w-5 h-5" /> Add Destination
                </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-white/80 border-collapse">
                    <thead className="bg-white/[0.03] uppercase text-[10px] tracking-[0.1em] font-bold text-white/40 border-b border-white/10">
                        <tr>
                            <th className="px-8 py-5">Image</th>
                            <th className="px-8 py-5 text-center">Country Name</th>
                            <th className="px-8 py-5 text-center">Grid Position</th>
                            <th className="px-8 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05]">
                        {destinations.map((dest) => (
                            <tr key={dest.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="w-14 h-10 rounded-lg overflow-hidden border border-white/10 shadow-lg group-hover:border-white/20 transition-colors">
                                        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 transition-all duration-300" />
                                    </div>
                                </td>
                                <td className="px-8 py-5 font-semibold text-white text-base text-center">{dest.name}</td>
                                <td className="px-8 py-5 text-center tracking-wide font-mono text-white/60">
                                    <span className="px-2 py-1 rounded bg-white/5 border border-white/5">{dest.position}</span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        <button
                                            onClick={() => handleOpenModal(dest)}
                                            className="text-white/40 hover:text-gold p-2.5 rounded-lg hover:bg-gold/5 transition-all"
                                            title="Edit"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => deleteDestination(dest.id)}
                                            className="text-white/40 hover:text-red-400 p-2.5 rounded-lg hover:bg-red-400/5 transition-all"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {destinations.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-white/50">No destinations found. Add one above.</td>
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
                                {editingId ? 'Edit Destination' : 'Add Destination'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Country Name</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Image URL</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                    placeholder="/images/country-usa.jpg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Grid Position</label>
                                <select
                                    value={formData.position}
                                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold [&>option]:bg-navy"
                                >
                                    <option value="top-left">Top Left</option>
                                    <option value="top-right">Top Right</option>
                                    <option value="mid-left">Mid Left</option>
                                    <option value="mid-right">Mid Right</option>
                                    <option value="bottom-left">Bottom Left</option>
                                    <option value="bottom-right">Bottom Right</option>
                                </select>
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
