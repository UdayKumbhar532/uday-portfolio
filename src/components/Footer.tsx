import { motion } from 'framer-motion';
import {
  ArrowUp,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';

interface FooterProps {
  onNavigate: (page: 'home' | 'resume', hash?: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const quickLinks = [
  { label: 'Home', hash: '#hero' },
  { label: 'About', hash: '#about' },
  { label: 'Services', hash: '#services' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Education', hash: '#experience' },
  { label: 'Certificates', hash: '#certificates' },
  { label: 'Contact', hash: '#contact' },
];

export default function Footer({
  onNavigate,
  theme,
  onToggleTheme,
}: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-[#0B1120] text-slate-600 dark:text-slate-400 pt-16 pb-10 border-t border-slate-200 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Top CTA Strip matching Hero's soft slate-blue wash */}
        <div className="rounded-2xl bg-gradient-to-br from-[#EAF0FA] via-[#F7F9FD] to-[#EBF1FB] dark:from-[#131C31] dark:via-[#0F172A] dark:to-[#16223D] border border-slate-200/90 dark:border-blue-500/25 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              {portfolioData.availability}
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
              Ready to collaborate or discuss an opportunity?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Explore my complete resume or reach out directly via email.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('resume')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white dark:bg-[#0F172A] hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-blue-500/30 text-slate-800 dark:text-slate-100 text-sm font-semibold shadow-2xs transition cursor-pointer"
            >
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              View Resume
            </button>
            <a
              href={`mailto:${portfolioData.socials.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold shadow-xs transition-colors"
            >
              <Mail className="w-4 h-4" />
              Email Me
            </a>
          </div>
        </div>

        {/* Main 3-Column Footer Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home', '#hero')}
              className="cursor-pointer focus:outline-none"
            >
              <BrandLogo size="md" showTagline />
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              {portfolioData.tagline} Focused on Python, Django, MySQL, and AI-augmented software engineering.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              {portfolioData.location}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">
              Quick Links
            </h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {quickLinks.map((link) => (
                <button
                  key={link.hash}
                  type="button"
                  onClick={() => onNavigate('home', link.hash)}
                  className="text-left text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer font-medium"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold">
              Connect
            </h4>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <a
                href={`mailto:${portfolioData.socials.email}`}
                className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition font-medium"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                {portfolioData.socials.email}
              </a>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                {portfolioData.socials.phone}
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-full bg-slate-50 dark:bg-[#131C31] border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-blue-500/50 transition"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-full bg-slate-50 dark:bg-[#131C31] border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-500/50 transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${portfolioData.socials.email}`}
                aria-label="Email"
                className="p-2.5 rounded-full bg-slate-50 dark:bg-[#131C31] border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-500/50 transition"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Back to top"
                className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Animated Theme Toggle Bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="font-mono hidden sm:inline">
              Built with React, TypeScript &amp; Tailwind CSS
            </span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} showLabel />
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
