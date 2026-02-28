import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import DestinationsPage from './pages/DestinationsPage';
import ProgramsPage from './pages/ProgramsPage';
import ProgramDetailsPage from './pages/ProgramDetailsPage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import ScrollToTop from './components/ScrollToTop';

import { DataProvider } from './context/DataContext';
import AdminLayout from './pages/admin/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import DestinationsAdmin from './pages/admin/DestinationsAdmin';
import ProgramsAdmin from './pages/admin/ProgramsAdmin';
import ServicesAdmin from './pages/admin/ServicesAdmin';
import BlogAdmin from './pages/admin/BlogAdmin';
import ContactsAdmin from './pages/admin/ContactsAdmin';
import SeoAdmin from './pages/admin/SeoAdmin';

gsap.registerPlugin(ScrollTrigger);

function App() {
  return (
    <HelmetProvider>
      <DataProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout><HomePage /></Layout>} />
            <Route path="/destinations" element={<Layout><DestinationsPage /></Layout>} />
            <Route path="/programs" element={<Layout><ProgramsPage /></Layout>} />
            <Route path="/programs/:id" element={<Layout><ProgramDetailsPage /></Layout>} />
            <Route path="/services" element={<Layout><ServicesPage /></Layout>} />
            <Route path="/blog" element={<Layout><BlogPage /></Layout>} />
            <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
            <Route path="/login" element={<LoginPage />} />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="destinations" element={<DestinationsAdmin />} />
                <Route path="programs" element={<ProgramsAdmin />} />
                <Route path="services" element={<ServicesAdmin />} />
                <Route path="blog" element={<BlogAdmin />} />
                <Route path="contacts" element={<ContactsAdmin />} />
                <Route path="seo" element={<SeoAdmin />} />
              </Route>
            </Route>
          </Routes>
        </Router>
      </DataProvider>
    </HelmetProvider>
  );
}

export default App;
