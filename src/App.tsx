import { useCallback, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { LeadsPage } from './pages/LeadsPage';
import { ProcessPage } from './pages/ProcessPage';
import { ServicesPage } from './pages/ServicesPage';
import type { NavigateOptions, PageRoute } from './types/navigation';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/about',
  '/services',
  '/process',
  '/faq',
  '/contact',
  '/leads',
]);

function normalizePathname(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(cleaned as PageRoute) ? (cleaned as PageRoute) : '/';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    normalizePathname(window.location.pathname)
  );
  const [contactOptions, setContactOptions] = useState<NavigateOptions | undefined>(undefined);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizePathname(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute, options?: NavigateOptions) => {
    if (options) {
      setContactOptions(options);
    } else if (nextRoute !== '/contact') {
      setContactOptions(undefined);
    }
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState(null, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0B0B0C] text-[#F4F1EA]">
        <Navbar currentRoute={route} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {route === '/' && <HomePage onNavigate={handleNavigate} />}
              {route === '/about' && <AboutPage onNavigate={handleNavigate} />}
              {route === '/services' && <ServicesPage onNavigate={handleNavigate} />}
              {route === '/process' && <ProcessPage onNavigate={handleNavigate} />}
              {route === '/faq' && <FaqPage onNavigate={handleNavigate} />}
              {route === '/contact' && <ContactPage initialOptions={contactOptions} />}
              {route === '/leads' && <LeadsPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
        <Analytics />
      </div>
    </MotionConfig>
  );
}
