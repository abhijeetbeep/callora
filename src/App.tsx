import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AIConciergeDrawer } from './components/AIConciergeDrawer';
import { WhatsAppChatWidget } from './components/WhatsAppChatWidget';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { DashboardPage } from './pages/DashboardPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ContactPage } from './pages/ContactPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { applyRouteSeo, DEFAULT_ROUTE_SEO } from './utils/seo';

const PAGE_EASE = [0.22, 1, 0.36, 1] as const;

function getCurrentRoute() {
  return window.location.pathname + window.location.search;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => getCurrentRoute());
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const onPopState = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path === route) {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    window.history.pushState({}, '', path);
    setRoute(path);
  };

  const [pathname, search] = route.split('?');
  const params = new URLSearchParams(search || '');

  useEffect(() => {
    if (pathname.startsWith('/services/')) return;
    const seoConfig = DEFAULT_ROUTE_SEO[pathname || '/'] ?? DEFAULT_ROUTE_SEO['/'];
    applyRouteSeo(seoConfig);
  }, [pathname]);

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomePage onNavigate={navigate} />;
    }
    if (pathname === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (pathname === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (pathname.startsWith('/services/')) {
      const slug = pathname.replace('/services/', '').split('/')[0];
      return <ServicesPage slug={slug} onNavigate={navigate} />;
    }
    if (pathname === '/projects') {
      return <ProjectsPage onNavigate={navigate} />;
    }
    if (pathname === '/showcase') {
      return <ShowcasePage onNavigate={navigate} />;
    }
    if (pathname === '/dashboard') {
      return <DashboardPage onNavigate={navigate} />;
    }
    if (pathname === '/appointment') {
      return <AppointmentPage initialService={params.get('service') || undefined} />;
    }
    if (pathname === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0F172A]">
        <Navbar currentPath={pathname} onNavigate={navigate} />
        <AnimatePresence
          mode="wait"
          initial={false}
          onExitComplete={() => {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            ScrollTrigger.refresh();
          }}
        >
          <motion.div
            key={pathname || '/'}
            className="min-h-screen"
            initial={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, filter: 'blur(5px)' }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transitionEnd: { filter: 'none', transform: 'none' },
                  }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10, filter: 'blur(4px)' }
            }
            transition={
              reducedMotion
                ? { duration: 0.12 }
                : { duration: 0.26, ease: PAGE_EASE }
            }
            onAnimationComplete={() => {
              ScrollTrigger.refresh();
            }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
        <Footer onNavigate={navigate} />
        <AIConciergeDrawer onNavigate={navigate} />
        <WhatsAppChatWidget />
      </div>
    </MotionConfig>
  );
}
