import { useState } from 'react';
import { useData, type Blog } from '../../context/DataContext';
import { Pencil, Trash2, Plus, X } from 'lucide-react';

export default function BlogAdmin() {
    const { blogs, addBlog, updateBlog, deleteBlog } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [formData, setFormData] = useState({ title: '', excerpt: '', image: '', date: '', category: 'General' });

    const handleOpenModal = (blog?: Blog) => {
        if (blog) {
            setEditingId(blog.id);
            setFormData({ title: blog.title, excerpt: blog.excerpt, image: blog.image, date: blog.date, category: blog.category });
        } else {
            setEditingId(null);
            const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
            setFormData({ title: '', excerpt: '', image: '', date: today, category: 'General' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingId) {
            updateBlog(editingId, formData);
        } else {
            addBlog(formData);
        }
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-white tracking-tight">Blog Posts</h1>
                    <p className="text-white/50 mt-1">Write and manage articles for the news feed.</p>
                </div>
                <button
                    onClick={() => handleOpenModal()}
                    className="bg-gold text-navy px-6 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gold-light transition-all duration-200 shadow-lg shadow-gold/10"
                >
                    <Plus className="w-5 h-5" /> Create Post
                </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-white/80 border-collapse">
                    <thead className="bg-white/[0.03] uppercase text-[10px] tracking-[0.1em] font-bold text-white/40 border-b border-white/10">
                        <tr>
                            <th className="px-8 py-5">Post Content</th>
                            <th className="px-8 py-5">Category & Date</th>
                            <th className="px-8 py-5 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05]">
                        {blogs.map((blog) => (
                            <tr key={blog.id} className="hover:bg-white/[0.02] transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="font-bold text-white text-base mb-1 group-hover:text-gold transition-colors truncate max-w-md">{blog.title}</div>
                                    <div className="text-white/40 line-clamp-1 max-w-md text-sm leading-relaxed">{blog.excerpt}</div>
                                </td>
                                <td className="px-8 py-5">
                                    <div className="flex flex-col gap-1.5">
                                        <span className="inline-block w-fit bg-white/5 text-white/70 border border-white/10 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide">
                                            {blog.category}
                                        </span>
                                        <span className="text-white/30 text-[11px] font-mono tracking-tighter uppercase">{blog.date}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-right whitespace-nowrap">
                                    <div className="flex items-center justify-end gap-1">
                                        <button
                                            onClick={() => handleOpenModal(blog)}
                                            className="text-white/40 hover:text-gold p-2.5 rounded-lg hover:bg-gold/5 transition-all"
                                            title="Edit"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => deleteBlog(blog.id)}
                                            className="text-white/40 hover:text-red-400 p-2.5 rounded-lg hover:bg-red-400/5 transition-all"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {blogs.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-6 py-8 text-center text-white/50">No blog posts found. Add one above.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-navy border border-white/10 w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
                        <div className="flex justify-between items-center p-6 border-b border-white/10 shrink-0">
                            <h3 className="text-xl font-heading font-bold text-white">
                                {editingId ? 'Edit Post' : 'Create Post'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-white/50 hover:text-white">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Article Title</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1">Category</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-white/70 mb-1">Publish Date</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        placeholder="e.g. Jan 15, 2026"
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Image URL</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.image}
                                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold"
                                    placeholder="/images/blog-departure.jpg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-white/70 mb-1">Excerpt / Summary</label>
                                <textarea
                                    required
                                    rows={4}
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gold resize-none"
                                />
                            </div>

                            <div className="pt-4 flex justify-end gap-3 shrink-0">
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
                                    Save Post
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
