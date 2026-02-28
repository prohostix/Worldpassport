import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';

export interface Destination {
    id: string;
    name: string;
    image: string;
    position: string;
}

export interface Program {
    id: string;
    iconName: string; // Storing string name of lucide icon to avoid serializing React components
    title: string;
    description: string;
    image: string;
}

export interface Service {
    id: string;
    iconName: string;
    title: string;
    description: string;
    image: string;
}

export interface Blog {
    id: string;
    title: string;
    excerpt: string;
    image: string;
    date: string;
    category: string;
}

export interface ContactMessage {
    id: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    createdAt: string;
}

export interface SeoSettings {
    title: string;
    description: string;
    keywords: string;
}

interface DataState {
    destinations: Destination[];
    programs: Program[];
    services: Service[];
    blogs: Blog[];
    contacts: ContactMessage[];
    seo: SeoSettings;
    isAuthenticated: boolean;
    user: { email: string } | null;
}

interface DataContextType extends DataState {
    addDestination: (item: Omit<Destination, 'id'>) => void;
    updateDestination: (id: string, item: Partial<Destination>) => void;
    deleteDestination: (id: string) => void;

    addProgram: (item: Omit<Program, 'id'>) => void;
    updateProgram: (id: string, item: Partial<Program>) => void;
    deleteProgram: (id: string) => void;

    addService: (item: Omit<Service, 'id'>) => void;
    updateService: (id: string, item: Partial<Service>) => void;
    deleteService: (id: string) => void;

    addBlog: (item: Omit<Blog, 'id'>) => void;
    updateBlog: (id: string, item: Partial<Blog>) => void;
    deleteBlog: (id: string) => void;

    addContact: (item: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
    deleteContact: (id: string) => void;

    updateSeo: (settings: SeoSettings) => void;
    login: (email: string, pass: string) => Promise<boolean>;
    logout: () => void;
}

// --- Initial Default Mock Data ---
const DEFAULT_DATA: DataState = {
    destinations: [
        { id: uuidv4(), name: 'USA', image: '/images/country-usa.jpg', position: 'top-left' },
        { id: uuidv4(), name: 'UK', image: '/images/country-uk.jpg', position: 'top-right' },
        { id: uuidv4(), name: 'Canada', image: '/images/country-canada.jpg', position: 'mid-left' },
        { id: uuidv4(), name: 'Australia', image: '/images/country-australia.jpg', position: 'mid-right' },
        { id: uuidv4(), name: 'Germany', image: '/images/country-germany.jpg', position: 'bottom-left' },
        { id: uuidv4(), name: 'France', image: '/images/country-france.jpg', position: 'bottom-right' },
    ],
    programs: [
        { id: uuidv4(), iconName: 'BookOpen', title: 'Undergraduate Programs', description: "Start your academic journey with internationally recognized bachelor's degrees designed to build strong foundations.", image: '/images/program-ug.jpg' },
        { id: uuidv4(), iconName: 'GraduationCap', title: 'Postgraduate Programs', description: "Advance your knowledge through specialized master's degrees that open doors to leadership roles.", image: '/images/program-pg.jpg' },
        { id: uuidv4(), iconName: 'Award', title: 'Doctoral Programs', description: 'Pursue research excellence with PhD pathways at world-renowned institutions.', image: '/images/program-phd.jpg' },
        { id: uuidv4(), iconName: 'Layers', title: 'Diploma & Foundation', description: 'Fast-track entry into top universities with diploma and foundation courses.', image: '/images/program-diploma.jpg' },
    ],
    services: [
        { id: uuidv4(), iconName: 'MessageSquare', title: 'Career Counseling', description: 'Personalized guidance for your career path', image: '/images/service-counseling.jpg' },
        { id: uuidv4(), iconName: 'FileText', title: 'Visa Support', description: 'End-to-end visa application assistance', image: '/images/service-selection.jpg' },
        { id: uuidv4(), iconName: 'Search', title: 'University Selection', description: 'Find your perfect academic match', image: '/images/program-ug.jpg' },
        { id: uuidv4(), iconName: 'Home', title: 'Accommodation', description: 'Safe and comfortable housing options', image: '/images/service-accommodation.jpg' },
        { id: uuidv4(), iconName: 'BadgeDollarSign', title: 'Scholarships', description: 'Access to funding opportunities', image: '/images/blog-scholarship.jpg' },
        { id: uuidv4(), iconName: 'Plane', title: 'Pre-Departure', description: 'Complete travel preparation', image: '/images/blog-departure.jpg' },
    ],
    blogs: [
        { id: uuidv4(), title: 'Essential Pre-Departure Checklist for Students Going Abroad', excerpt: 'Preparing to study abroad is exciting, but it can feel overwhelming. A pre-departure checklist helps ensure you do not miss anything important.', image: '/images/blog-departure.jpg', date: 'Jan 15, 2026', category: 'Preparation' },
        { id: uuidv4(), title: 'Scholarships Every International Student Should Know About', excerpt: 'One of the biggest concerns for students is funding their education. Thankfully, many scholarships make studying abroad more accessible.', image: '/images/blog-scholarship.jpg', date: 'Jan 10, 2026', category: 'Funding' },
        { id: uuidv4(), title: 'How to Choose the Right Country to Study Abroad', excerpt: 'With so many options available, selecting the right study destination can feel overwhelming. Here is a practical guide to help you decide.', image: '/images/blog-destinations.jpg', date: 'Jan 5, 2026', category: 'Guidance' },
        { id: uuidv4(), title: 'Top 5 Benefits of Studying Abroad', excerpt: 'Studying abroad is more than just a degree—it is a life-changing journey. It builds knowledge, skills, and confidence while opening doors.', image: '/images/blog-benefits.jpg', date: 'Dec 28, 2025', category: 'Benefits' },
    ],
    contacts: [],
    seo: {
        title: "World Passport - Your Global Education Partner",
        description: "Study abroad with World Passport. We provide expert guidance for university selection, visa support, and career counseling to help you achieve your global education dreams.",
        keywords: "study abroad, international education, visa support, career counseling"
    },
    isAuthenticated: false,
    user: null
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<DataState>(() => {
        const saved = localStorage.getItem('worldpassport_data');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // migration for all required fields
                const migrated = { ...DEFAULT_DATA, ...parsed };

                // Ensure auth fields are explicitly handled if missing
                if (parsed.isAuthenticated === undefined) {
                    migrated.isAuthenticated = false;
                    migrated.user = null;
                }

                // Ensure SEO is handled
                if (!parsed.seo) {
                    migrated.seo = DEFAULT_DATA.seo;
                }

                return migrated;
            } catch (e) {
                console.error("Failed to parse local storage data:", e);
            }
        }
        return DEFAULT_DATA;
    });

    useEffect(() => {
        localStorage.setItem('worldpassport_data', JSON.stringify(data));
    }, [data]);

    // Generic helpers
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const addItem = <K extends keyof Omit<DataState, 'seo'>>(key: K, item: any) => {
        setData((prev) => ({
            ...prev,
            [key]: [...(prev[key] as any[]), { ...item, id: uuidv4() }],
        }));
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const updateItem = <K extends keyof Omit<DataState, 'seo'>>(key: K, id: string, updates: any) => {
        setData((prev) => ({
            ...prev,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            [key]: (prev[key] as any[]).map((item: any) => (item.id === id ? { ...item, ...updates } : item)),
        }));
    };

    const deleteItem = <K extends keyof Omit<DataState, 'seo'>>(key: K, id: string) => {
        setData((prev) => ({
            ...prev,
            [key]: (prev[key] as any[]).filter((item: any) => item.id !== id),
        }));
    };

    const contextValue: DataContextType = {
        ...data,

        addDestination: (item) => addItem('destinations', item),
        updateDestination: (id, updates) => updateItem('destinations', id, updates),
        deleteDestination: (id) => deleteItem('destinations', id),

        addProgram: (item) => addItem('programs', item),
        updateProgram: (id, updates) => updateItem('programs', id, updates),
        deleteProgram: (id) => deleteItem('programs', id),

        addService: (item) => addItem('services', item),
        updateService: (id, updates) => updateItem('services', id, updates),
        deleteService: (id) => deleteItem('services', id),

        addBlog: (item) => addItem('blogs', item),
        updateBlog: (id, updates) => updateItem('blogs', id, updates),
        deleteBlog: (id) => deleteItem('blogs', id),

        addContact: (item) => addItem('contacts', { ...item, createdAt: new Date().toISOString() }),
        deleteContact: (id) => deleteItem('contacts', id),

        updateSeo: (settings: SeoSettings) => {
            setData((prev) => ({
                ...prev,
                seo: settings
            }));
        },
        login: async (email, pass) => {
            // Simple mock authentication
            if (email === 'admin@worldpassport.com' && pass === 'admin123') {
                setData(prev => ({ ...prev, isAuthenticated: true, user: { email } }));
                return true;
            }
            return false;
        },
        logout: () => {
            setData(prev => ({ ...prev, isAuthenticated: false, user: null }));
        }
    };

    return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
}

export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}
