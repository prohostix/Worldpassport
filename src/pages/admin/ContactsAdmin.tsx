import { useData } from '../../context/DataContext';
import { Trash2, MessageSquare } from 'lucide-react';

export default function ContactsAdmin() {
    const { contacts, deleteContact } = useData();

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold text-white tracking-tight flex items-center gap-3">
                        <MessageSquare className="w-8 h-8 text-gold" />
                        Inquiries
                    </h1>
                    <p className="text-white/50 mt-1">Direct messages from potential students and partners.</p>
                </div>
                <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-white/70 text-sm font-bold flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
                    {contacts.length} Total Messages
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {contacts.map((contact) => (
                    <div key={contact.id} className="bg-navy-light/20 border border-white/10 rounded-2xl p-8 flex flex-col h-full relative group hover:border-gold/30 hover:shadow-[0_0_30px_rgba(212,175,55,0.05)] transition-all duration-300">
                        <button
                            onClick={() => deleteContact(contact.id)}
                            className="absolute top-6 right-6 p-2.5 text-white/20 hover:text-red-400 bg-white/5 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-red-400/10"
                            title="Delete Submission"
                        >
                            <Trash2 className="w-4 h-4" />
                        </button>

                        <div className="mb-6">
                            <h3 className="font-heading font-extrabold text-xl text-white tracking-tight">{contact.name}</h3>
                            <div className="text-white/30 text-[10px] uppercase tracking-[0.2em] font-bold mt-1 shadow-gold/20">
                                {new Date(contact.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </div>

                        <div className="space-y-3 mb-8">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/30 text-xs font-bold border border-white/10">@</div>
                                <span className="text-white/70 text-sm font-medium truncate">{contact.email}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/30 text-xs font-bold border border-white/10">#</div>
                                <span className="text-white/70 text-sm font-medium">{contact.phone}</span>
                            </div>
                        </div>

                        <div className="mt-auto bg-black/40 rounded-xl p-6 text-sm text-white/90 leading-relaxed italic border-l-4 border-gold shadow-inner">
                            "{contact.message}"
                        </div>
                    </div>
                ))}

                {contacts.length === 0 && (
                    <div className="col-span-full py-20 text-center flex flex-col items-center">
                        <MessageSquare className="w-12 h-12 text-white/20 mb-4" />
                        <h3 className="text-xl font-heading text-white/80 mb-2">No Messages Yet</h3>
                        <p className="text-white/50 max-w-sm">When users fill out the contact form on your site, their submissions will appear here securely.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
