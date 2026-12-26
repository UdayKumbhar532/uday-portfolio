import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, Copy, FileText, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface HeroSectionProps {
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

export default function HeroSection({
  onOpenResume,
  onCopyEmail,
}: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-end lg:items-center pt-28 pb-0 overflow-hidden border-b border-slate-200/70 dark:border-slate-800/80 bg-gradient-to-br from-[#EEF3FB] via-[#FAFBFD] to-[#EDF2FA] dark:from-[#0B1120] dark:via-[#0F172A] dark:to-[#131E36] transition-colors duration-300"
    >
      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Shiny blue radial sheen in dark mode */}
      <div className="pointer-events-none hidden dark:block absolute -top-24 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-600/12 blur-[120px]" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full grid lg:grid-cols-12 gap-10 items-end relative z-10">
        {/* Left: Clean, Uncluttered Editorial Intro */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 space-y-6 pb-14 lg:pb-24 pt-4"
        >
          {/* Single Minimal Availability Pill */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-[#131C31]/90 backdrop-blur-xs border border-slate-200 dark:border-blue-500/30 text-slate-700 dark:text-slate-200 text-xs font-medium shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for Projects &amp; Roles • Hyderabad
            </span>
          </motion.div>

          {/* Clean, Punchy Headline */}
          <motion.div variants={itemVariants} className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-display font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Hi, I&apos;m {portfolioData.name}.
              <span className="block mt-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-sky-400 bg-clip-text text-transparent">
                Full-Stack &amp; AI Developer.
              </span>
            </h1>
          </motion.div>

          {/* Concise 2-Line Value Proposition */}
          <motion.p
            variants={itemVariants}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-xl max-w-xl leading-relaxed font-normal"
          >
            I craft fast, scalable web applications and AI-powered digital products—built with precision from idea to deployment.
          </motion.p>

          {/* Two Clean Primary CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-sm shadow-sm dark:shadow-blue-600/25 transition-colors"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white dark:bg-[#131C31] hover:bg-slate-50 dark:hover:bg-[#192540] border border-slate-200 dark:border-blue-500/30 hover:border-slate-300 text-slate-800 dark:text-slate-100 font-semibold text-sm shadow-2xs transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              View Resume
            </button>
          </motion.div>

          {/* Minimal Social & Email Row */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-3 pt-2 text-slate-500 dark:text-slate-400"
          >
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-full bg-white/80 dark:bg-[#131C31] hover:bg-white dark:hover:bg-[#192540] border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-full bg-white/80 dark:bg-[#131C31] hover:bg-white dark:hover:bg-[#192540] border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 dark:bg-[#131C31] hover:bg-white dark:hover:bg-[#192540] border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-mono transition cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  Copied Email
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  {portfolioData.socials.email}
                </>
              )}
            </button>
          </motion.div>
        </motion.div>

        {/* Right: Clean, Uncluttered Studio Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 relative flex justify-center lg:justify-end items-end min-h-[400px] sm:min-h-[500px]"
        >
          {/* Single subtle ambient glow & architectural ring */}
          <div className="pointer-events-none absolute bottom-10 right-6 w-80 h-80 rounded-full bg-blue-200/35 dark:bg-blue-500/20 blur-3xl -z-0" />
          <div className="pointer-events-none hidden sm:block absolute bottom-8 right-2 w-[370px] h-[370px] rounded-full border border-slate-300/50 dark:border-blue-400/20 -z-0" />

          {portfolioData.heroPhoto && (
            <img
              src={portfolioData.heroPhoto}
              alt={`${portfolioData.name} portrait`}
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
                maskImage: 'linear-gradient(to bottom, black 88%, transparent 100%)',
              }}
              className="relative z-10 w-[300px] sm:w-[370px] lg:w-[410px] max-h-[530px] object-contain object-bottom drop-shadow-[0_14px_28px_rgba(15,23,42,0.12)] dark:drop-shadow-[0_14px_32px_rgba(37,99,235,0.22)] select-none"
            />
          )}
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 5, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
        aria-label="Scroll to About section"
        className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-mono text-slate-400 hover:text-slate-700 dark:hover:text-blue-400 transition z-20"
      >
        <span>Scroll</span>
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.a>
    </section>
  );
}
