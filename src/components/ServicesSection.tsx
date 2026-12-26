import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Globe,
  Layers,
  Terminal,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const capabilities = [
  {
    step: '01',
    title: 'Full-Stack Web Applications',
    description:
      'I build complete, responsive web applications from frontend UI to backend logic—focused on clean user flows, fast load times, and reliable production deployment.',
    proof: 'Built in EazyPark & Ankita Dabba Service',
    icon: Globe,
    tags: ['React', 'TypeScript', 'HTML5 / CSS3', 'Tailwind CSS'],
  },
  {
    step: '02',
    title: 'Python & Django Backends',
    description:
      'Structured server-side systems with role-based authentication, admin dashboards, reservation workflows, and clean RESTful APIs.',
    proof: 'Core stack behind EazyPark',
    icon: Terminal,
    tags: ['Python', 'Django', 'Flask', 'REST APIs'],
  },
  {
    step: '03',
    title: 'Database Design & Management',
    description:
      'Well-structured relational schemas, persistent data modeling, and efficient SQL queries for real-time availability and order tracking.',
    proof: 'MySQL & Supabase PostgreSQL',
    icon: Database,
    tags: ['MySQL', 'SQL', 'Supabase', 'DBMS'],
  },
  {
    step: '04',
    title: 'AI-Augmented Software Delivery',
    description:
      'Leveraging ChatGPT, Claude, and Google Antigravity for rapid prototyping and debugging—combined with strict human-led review and testing.',
    proof: 'Faster iteration with high code quality',
    icon: Bot,
    tags: ['Google Antigravity', 'Prompt Engineering', 'Code Review'],
  },
  {
    step: '05',
    title: 'Generative AI & Agentic Workflows',
    description:
      'Designing practical AI-assisted features including smart matching, tool calling, RAG concepts, and automated user workflows.',
    proof: 'Google & Oracle AI Certified',
    icon: Layers,
    tags: ['Generative AI', 'AI Agents', 'RAG', 'Tool Calling'],
  },
  {
    step: '06',
    title: 'Core CS & Problem Solving',
    description:
      'Strong analytical foundation in Data Structures, Algorithms, and Object-Oriented Programming across Python, Java, and C.',
    proof: 'B.Tech CSE • 7.9/10 CGPA',
    icon: Code2,
    tags: ['DSA', 'OOP', 'Java', 'C'],
  },
];

export default function ServicesSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHoveringStage, setIsHoveringStage] = useState(false);
  const wheelLockRef = useRef(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 8) return;

      const goingNext = e.deltaY > 0;
      const goingPrev = e.deltaY < 0;

      if (goingNext && activeIndex < capabilities.length - 1) {
        e.preventDefault();
        if (!wheelLockRef.current) {
          wheelLockRef.current = true;
          setActiveIndex((prev) => Math.min(capabilities.length - 1, prev + 1));
          setTimeout(() => {
            wheelLockRef.current = false;
          }, 280);
        }
      } else if (goingPrev && activeIndex > 0) {
        e.preventDefault();
        if (!wheelLockRef.current) {
          wheelLockRef.current = true;
          setActiveIndex((prev) => Math.max(0, prev - 1));
          setTimeout(() => {
            wheelLockRef.current = false;
          }, 280);
        }
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [activeIndex]);

  return (
    <section
      id="services"
      className="py-24 bg-white dark:bg-[#0B1120] border-t border-slate-100 dark:border-slate-800/80 overflow-hidden transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="What I Do"
          title="Capabilities & focus areas."
          subtitle="Hover over the center deck and scroll to flip through each capability—or scroll outside to skip straight to Skills."
        />

        {/* Centered 3D Coverflow Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHoveringStage(true)}
          onMouseLeave={() => setIsHoveringStage(false)}
          className="relative h-[400px] sm:h-[420px] flex items-center justify-center select-none"
          style={{ perspective: 1400 }}
        >
          {capabilities.map((item, idx) => {
            const offset = idx - activeIndex;
            const absOffset = Math.abs(offset);
            const isVisible = absOffset <= 2;
            const isCenter = offset === 0;
            const Icon = item.icon;

            const translateX =
              offset === 0
                ? 0
                : offset > 0
                  ? offset === 1
                    ? 230
                    : 390
                  : offset === -1
                    ? -230
                    : -390;

            const scale = offset === 0 ? 1 : absOffset === 1 ? 0.88 : 0.78;
            const rotateY = offset === 0 ? 0 : offset > 0 ? -10 : 10;
            const opacity = !isVisible ? 0 : offset === 0 ? 1 : absOffset === 1 ? 0.85 : 0.45;
            const zIndex = 30 - absOffset * 10;

            return (
              <motion.article
                key={item.step}
                initial={false}
                animate={{
                  x: translateX,
                  scale,
                  rotateY,
                  opacity,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 240,
                  damping: 26,
                }}
                onClick={() => {
                  if (!isCenter && isVisible) setActiveIndex(idx);
                }}
                style={{
                  zIndex,
                  pointerEvents: isVisible ? 'auto' : 'none',
                }}
                className={`absolute w-[88vw] sm:w-[460px] lg:w-[500px] rounded-2xl border p-7 sm:p-8 flex flex-col justify-between min-h-[340px] transition-colors ${
                  isCenter
                    ? 'bg-gradient-to-br from-[#F4F7FC] via-white to-white dark:from-[#15203B] dark:via-[#111A2E] dark:to-[#0F172A] border-blue-300 dark:border-blue-500/45 shadow-xl dark:shadow-[0_12px_36px_rgba(37,99,235,0.18)]'
                    : 'bg-white/95 dark:bg-[#0F172A]/95 border-slate-200 dark:border-slate-800 shadow-md cursor-pointer hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center ${
                        isCenter
                          ? 'bg-white dark:bg-[#16223D] border-blue-200 dark:border-blue-500/35 shadow-2xs'
                          : 'bg-slate-50 dark:bg-[#131C31] border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300">
                      {item.step} / 06
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
                  <p className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">
                    ✓ {item.proof}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white dark:bg-[#0B1120] border border-slate-200 dark:border-slate-700/80 text-[11px] font-mono text-slate-700 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Controls: Prev / Dots / Next + Hover Indicator */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              disabled={activeIndex === 0}
              aria-label="Previous capability"
              className="p-2.5 rounded-full bg-slate-50 dark:bg-[#131C31] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 disabled:opacity-35 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 px-2">
              {capabilities.map((cap, idx) => (
                <button
                  key={cap.step}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${cap.title}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-blue-600 dark:bg-blue-400'
                      : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => Math.min(capabilities.length - 1, prev + 1))
              }
              disabled={activeIndex === capabilities.length - 1}
              aria-label="Next capability"
              className="p-2.5 rounded-full bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white disabled:opacity-35 transition cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <span
            className={`text-[11px] font-mono px-3 py-1 rounded-full border transition-colors ${
              isHoveringStage
                ? 'bg-blue-50 dark:bg-blue-500/15 border-blue-200 dark:border-blue-500/35 text-blue-700 dark:text-blue-300'
                : 'bg-slate-50 dark:bg-[#131C31] border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
            }`}
          >
            {isHoveringStage ? 'Deck Scroll Active' : 'Hover cards to scroll'}
          </span>
        </div>
      </div>
    </section>
  );
}
