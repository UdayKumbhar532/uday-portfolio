import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
  showLabel?: boolean;
}

export default function ThemeToggle({
  theme,
  onToggle,
  showLabel = false,
}: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`group relative inline-flex items-center gap-2 rounded-full border transition-all duration-300 cursor-pointer select-none ${
        showLabel ? 'px-3.5 py-1.5' : 'p-1.5'
      } ${
        isDark
          ? 'bg-[#131C31]/90 border-blue-500/30 text-blue-300 hover:border-blue-400/60 shadow-[0_0_16px_rgba(37,99,235,0.2)]'
          : 'bg-white/90 border-slate-200/90 text-slate-700 hover:border-slate-300 shadow-xs'
      }`}
    >
      {/* Animated Sliding Pill Track */}
      <span
        className={`relative w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-300 ${
          isDark ? 'bg-blue-600/35' : 'bg-slate-200/80'
        }`}
      >
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 450, damping: 28 }}
          className={`w-5 h-5 rounded-full flex items-center justify-center shadow-sm ${
            isDark
              ? 'ml-auto bg-blue-500 text-white shadow-[0_0_10px_rgba(59,130,246,0.75)]'
              : 'mr-auto bg-white text-amber-500'
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            {isDark ? (
              <motion.span
                key="moon"
                initial={{ rotate: -90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <Moon className="w-3 h-3" />
              </motion.span>
            ) : (
              <motion.span
                key="sun"
                initial={{ rotate: 90, scale: 0.5, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: -90, scale: 0.5, opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <Sun className="w-3 h-3" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.span>
      </span>

      {showLabel && (
        <span className="text-xs font-mono font-medium">
          {isDark ? 'Dark' : 'Light'}
        </span>
      )}
    </button>
  );
}
