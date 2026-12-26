import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Command, FileText, Menu, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  currentPage: 'home' | 'resume';
  onNavigate: (page: 'home' | 'resume', hash?: string) => void;
  onOpenCommand: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Navbar({
  currentPage,
  onNavigate,
  onOpenCommand,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      if (currentPage !== 'home') return;

      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(`#${sections[i]}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate('home', href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 pointer-events-none">
      {/* Top scroll progress indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-blue-600 to-indigo-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Centered Floating Glassmorphic Pill Bar */}
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 pointer-events-auto">
        {/* Brand Pill */}
        <button
          type="button"
          onClick={() => handleLinkClick('#hero')}
          className="px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#131C31]/85 backdrop-blur-md border border-slate-200/90 dark:border-blue-500/25 shadow-xs focus:outline-none cursor-pointer hover:border-slate-300 dark:hover:border-blue-400/50 transition"
        >
          <BrandLogo size="sm" />
        </button>

        {/* Center Floating Nav Pill */}
        <nav className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-white/85 dark:bg-[#131C31]/85 backdrop-blur-md border border-slate-200/90 dark:border-blue-500/25 shadow-sm">
          {navLinks.map((link) => {
            const isActive = currentPage === 'home' && activeSection === link.href;
            return (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className={`relative px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-full transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-floating-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 -z-10 shadow-xs"
                  />
                )}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: ThemeToggle + Ctrl+K + Resume + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />

          <button
            type="button"
            onClick={onOpenCommand}
            title="Quick Jump (Ctrl + K)"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/85 dark:bg-[#131C31]/85 backdrop-blur-md border border-slate-200/90 dark:border-blue-500/25 text-xs font-mono text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-blue-400/50 shadow-xs transition cursor-pointer"
          >
            <Command className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('resume');
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all shadow-xs cursor-pointer ${
              currentPage === 'resume'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-500 hover:bg-blue-600 dark:hover:bg-blue-500 hover:border-blue-600'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-full bg-white/90 dark:bg-[#131C31]/90 backdrop-blur-md border border-slate-200 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 shadow-xs transition"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mt-2 max-w-6xl mx-auto rounded-2xl bg-white/95 dark:bg-[#131C31]/95 backdrop-blur-md border border-slate-200 dark:border-blue-500/25 shadow-xl p-3 pointer-events-auto"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => handleLinkClick(link.href)}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    currentPage === 'home' && activeSection === link.href
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
