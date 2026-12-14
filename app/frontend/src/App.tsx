import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { I18nProvider } from '@/lib/i18n';
import { AuthProvider } from '@/contexts/AuthContext';
import Index from './pages/Index';
import About from './pages/About';
import Services from './pages/Services';
import IsoConsulting from './pages/IsoConsulting';
import DigitalSolutions from './pages/DigitalSolutions';
import Projects from './pages/Projects';
import Clients from './pages/Clients';
import Contact from './pages/Contact';
import Academy from './pages/Academy';
import { Careers } from './pages/ContentPages';
import Insights from './pages/Insights';
import Readiness from './pages/Readiness';
import Faq from './pages/Faq';
import Verify from './pages/Verify';
import { Privacy, Terms } from './pages/Legal';
import AuthCallback from './pages/AuthCallback';
import AuthError from './pages/AuthError';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/about" element={<About />} />
    <Route path="/services" element={<Services />} />
    <Route path="/iso-consulting" element={<IsoConsulting />} />
    <Route path="/digital-solutions" element={<DigitalSolutions />} />
    <Route path="/projects" element={<Projects />} />
    <Route path="/clients" element={<Clients />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/iso-readiness" element={<Readiness />} />
    <Route path="/faq" element={<Faq />} />
    <Route path="/verify-certificate" element={<Verify />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/terms" element={<Terms />} />
    {/* Earlier addresses kept working */}
    <Route path="/sectors" element={<Clients />} />
    <Route path="/case-studies" element={<Projects />} />
    <Route path="/academy" element={<Academy />} />
    <Route path="/insights" element={<Insights />} />
    <Route path="/careers" element={<Careers />} />
    <Route path="*" element={<NotFound />} />
    <Route path="/auth/callback" element={<AuthCallback />} />
    <Route path="/auth/error" element={<AuthError />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
export { AppRoutes };