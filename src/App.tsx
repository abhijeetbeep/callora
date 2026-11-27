import { useEffect, useState } from 'react';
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

function getCurrentRoute() {
  return window.location.pathname + window.location.search;
}

export default function App() {
  const [route, setRoute] = useState<string>(() => getCurrentRoute());

  useEffect(() => {
    const onPopState = () => {
      setRoute(getCurrentRoute());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (path: string) => {
    if (path === route) return;
    window.history.pushState({}, '', path);
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const [pathname, search] = route.split('?');
  const params = new URLSearchParams(search || '');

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
    <div className="min-h-screen bg-white text-[#0F172A]">
      <Navbar currentPath={pathname} onNavigate={navigate} />
      {renderPage()}
      <Footer onNavigate={navigate} />
      <AIConciergeDrawer onNavigate={navigate} />
      <WhatsAppChatWidget />
    </div>
  );
}
