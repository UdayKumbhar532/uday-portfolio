import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import ResumePage from './components/ResumePage';
import CommandPalette from './components/CommandPalette';
import CursorGlow from './components/CursorGlow';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolio';

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'resume'>(() =>
    window.location.pathname === '/resume' ? 'resume' : 'home'
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [commandOpen, setCommandOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(window.location.pathname === '/resume' ? 'resume' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(portfolioData.socials.email);
    showToast(`Copied ${portfolioData.socials.email} to clipboard`);
  };

  const handleNavigate = (page: 'home' | 'resume', hash?: string) => {
    if (page === 'resume') {
      if (window.location.pathname !== '/resume') {
        window.history.pushState({}, '', '/resume');
      }
      setCurrentPage('resume');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    setCurrentPage('home');

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <CursorGlow />
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenCommand={() => setCommandOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {currentPage === 'resume' ? (
        <ResumePage
          onBack={() => handleNavigate('home', '#hero')}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
      ) : (
        <main>
          <HeroSection
            onOpenResume={() => handleNavigate('resume')}
            onCopyEmail={handleCopyEmail}
          />
          <AboutSection />
          <ServicesSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificatesSection />
          <ContactSection />
        </main>
      )}

      <Footer
        onNavigate={handleNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigate={handleNavigate}
        onCopyEmail={handleCopyEmail}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 dark:bg-[#131C31] text-white text-xs sm:text-sm font-medium shadow-xl border border-slate-700 dark:border-blue-500/30"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
