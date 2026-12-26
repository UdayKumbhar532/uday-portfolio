import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const isDecimal = value % 1 !== 0;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.25,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplay(isDecimal ? Number(latest.toFixed(1)) : Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [inView, value, isDecimal]);

  return (
    <span ref={ref} className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white">
      {isDecimal ? display.toFixed(1) : display}
      <span className="text-blue-600 dark:text-blue-400">{suffix}</span>
    </span>
  );
}

const workflowSteps = [
  {
    step: '01',
    title: 'Research & Plan',
    desc: 'AI-augmented ideation & clean architecture',
  },
  {
    step: '02',
    title: 'Build & Integrate',
    desc: 'Python, Django, React & MySQL systems',
  },
  {
    step: '03',
    title: 'Test & Ship',
    desc: 'Human-led review, validation & live deploy',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#0B1120] transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering with clarity, speed & purpose."
          subtitle="Who I am, how I think, and how I turn real-world requirements into dependable software."
        />

        {/* Modern Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 7 Cols: Story + 3-Step Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-2xl bg-slate-50/80 dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between space-y-7"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-[#16223D] border border-slate-200 dark:border-blue-500/30 text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">
                <Sparkles className="w-3.5 h-3.5" />
                Problem Solver &amp; Builder
              </div>

              <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white leading-snug">
                Final-year Computer Science student bridging solid CS fundamentals with modern AI-augmented development.
              </h3>

              <div className="space-y-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                <p>
                  With a strong foundation in <span className="font-semibold text-slate-800 dark:text-white">Python, Java, C, Data Structures, OOP, and DBMS</span>, I build practical full-stack web applications using Django, Flask, React, and MySQL.
                </p>
                <p>
                  I pair modern AI tools like ChatGPT, Claude, and Google Antigravity for rapid research and prototyping with disciplined <span className="font-semibold text-slate-800 dark:text-white">human-led code review, testing, and validation</span>—delivering clean, production-ready software faster.
                </p>
              </div>
            </div>

            {/* 3-Step Workflow Strip */}
            <div className="grid sm:grid-cols-3 gap-3 pt-5 border-t border-slate-200/80 dark:border-slate-800">
              {workflowSteps.map((w) => (
                <div
                  key={w.step}
                  className="p-3.5 rounded-xl bg-white dark:bg-[#0D1526] border border-slate-200/90 dark:border-slate-800 shadow-2xs"
                >
                  <span className="text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400">
                    {w.step}
                  </span>
                  <p className="font-display font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                    {w.title}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">
                    {w.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 5 Cols: Executive Snapshot Card + 2x2 Animated Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Executive Snapshot Card (Harmonized Palette) */}
            <div className="rounded-2xl bg-gradient-to-br from-[#EAF0FA] via-[#F7F9FD] to-[#EBF1FB] dark:from-[#131C31] dark:via-[#10192D] dark:to-[#172442] border border-slate-200 dark:border-blue-500/25 text-slate-900 dark:text-slate-100 p-6 sm:p-7 space-y-5 shadow-2xs">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
                <div>
                  <p className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    {portfolioData.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                    {portfolioData.location}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-[11px] font-mono font-medium">
                  Open to Work
                </span>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      B.Tech — Computer Science &amp; Engineering
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Bhaskar Engineering College • 2023–2027
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">
                      Core Specialization
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Full-Stack Web Apps, Django/MySQL &amp; Generative AI
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2x2 Animated Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 flex-1">
              {portfolioData.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-slate-50/80 dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center text-center"
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Core Strengths Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-6 p-4 sm:p-5 rounded-2xl bg-slate-50/70 dark:bg-[#111A2E] border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4"
        >
          <span className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            Core Strengths
          </span>
          <div className="flex flex-wrap gap-2">
            {portfolioData.coreStrengths.map((strength) => (
              <span
                key={strength}
                className="px-3 py-1 rounded-full bg-white dark:bg-[#0D1526] border border-slate-200 dark:border-slate-700/80 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-2xs"
              >
                {strength}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
