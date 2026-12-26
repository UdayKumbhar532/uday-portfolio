import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  FileText,
  GraduationCap,
  Home,
  Mail,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: 'home' | 'resume', hash?: string) => void;
  onCopyEmail: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  const actions = [
    { id: 'home', label: 'Go to Home', group: 'Navigation', icon: Home, run: () => onNavigate('home', '#hero') },
    { id: 'about', label: 'About Uday', group: 'Navigation', icon: User, run: () => onNavigate('home', '#about') },
    { id: 'services', label: 'What I Do Best', group: 'Navigation', icon: Sparkles, run: () => onNavigate('home', '#services') },
    { id: 'skills', label: 'Skills & Tech Stack', group: 'Navigation', icon: Code2, run: () => onNavigate('home', '#skills') },
    { id: 'projects', label: 'Featured Projects', group: 'Navigation', icon: Briefcase, run: () => onNavigate('home', '#projects') },
    { id: 'education', label: 'Education & Timeline', group: 'Navigation', icon: GraduationCap, run: () => onNavigate('home', '#experience') },
    { id: 'certificates', label: 'Certifications', group: 'Navigation', icon: Award, run: () => onNavigate('home', '#certificates') },
    { id: 'contact', label: 'Contact / Send Message', group: 'Navigation', icon: Mail, run: () => onNavigate('home', '#contact') },
    { id: 'resume', label: 'Open Full Resume (/resume)', group: 'Quick Actions', icon: FileText, run: () => onNavigate('resume') },
    {
      id: 'copy-email',
      label: `Copy Email (${portfolioData.socials.email})`,
      group: 'Quick Actions',
      icon: copied ? Check : Copy,
      run: () => {
        onCopyEmail();
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-slate-900/45 backdrop-blur-xs flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-blue-500/30 shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search sections, resume, or actions..."
                className="w-full text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Actions List */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <p className="text-center text-xs text-slate-500 dark:text-slate-400 py-8">
                  No matching commands found.
                </p>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        item.run();
                        if (item.id !== 'copy-email') onClose();
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                        <span className="font-medium">{item.label}</span>
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 bg-slate-50 dark:bg-[#0D1526] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
              <span>Quick Jump</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
