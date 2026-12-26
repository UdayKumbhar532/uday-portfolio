import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';

const milestoneStrip = [
  { year: '2021', label: 'Intermediate (MPC)', active: false },
  { year: '2023', label: 'Started B.Tech CSE', active: false },
  { year: '2025', label: 'Project Preparation', active: false },
  { year: '2026', label: '2+ Live Projects', active: true },
  { year: '2027', label: 'B.Tech Graduation', active: false },
];

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="py-24 bg-slate-50 dark:bg-[#0E1526] border-y border-slate-200/80 dark:border-slate-800/80 overflow-hidden transition-colors"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Experience & Education"
          title="My journey from 2021 to 2027."
          subtitle="From building my analytical foundation in Intermediate (94%) to B.Tech CSE, preparing for real-world projects since 2025, and shipping live builds."
        />

        {/* Visual 2021 → 2027 Milestone Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="mb-14 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 shadow-2xs"
        >
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 relative">
            {milestoneStrip.map((m) => (
              <div key={m.year} className="flex flex-col items-start sm:items-center sm:text-center gap-1.5">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border ${
                    m.active
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-[#0D1526] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {m.year}
                </span>
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll-Linked Self-Drawing Vertical Timeline */}
        <div ref={containerRef} className="relative pl-8 md:pl-0">
          {/* Background static spine */}
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 dark:bg-slate-800 -translate-x-1/2" />

          {/* Self-drawing animated spine */}
          <motion.div
            style={{ scaleY: lineScaleY }}
            className="absolute left-3 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-600 to-indigo-500 dark:from-blue-400 dark:to-sky-400 -translate-x-1/2 origin-top"
          />

          <div className="space-y-10">
            {portfolioData.timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isWork = item.type === 'work';

              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="absolute left-[-20px] md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-[#131C31] border-2 border-blue-600 dark:border-blue-400 flex items-center justify-center shadow-sm z-10"
                  >
                    {isWork ? (
                      <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    ) : (
                      <GraduationCap className="w-4 h-4 text-slate-700 dark:text-slate-200" />
                    )}
                  </motion.div>

                  {/* Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -36 : 36 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <div className="p-6 rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-500/40 shadow-xs hover:shadow-md transition-all">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30 font-medium">
                          {item.period}
                        </span>
                        {item.score && (
                          <span className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-100 dark:bg-[#0D1526] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-semibold">
                            {item.score}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                        {item.roleOrDegree}
                      </h3>
                      <div className="flex flex-wrap items-center justify-between gap-2 mt-1">
                        <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                          {item.organization}
                        </p>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {item.location}
                        </span>
                      </div>

                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {item.achievements.map((ach) => (
                          <li
                            key={ach}
                            className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-1.5 shrink-0" />
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
