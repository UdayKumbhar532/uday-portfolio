import { motion } from 'framer-motion';
import { Bot, Cpu, Sparkles, Terminal, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';

const dailyTools = [
  { name: 'Google Antigravity', role: 'AI-Augmented IDE & Agentic Coding', icon: Sparkles },
  { name: 'ChatGPT', role: 'Research, Ideation & Problem Solving', icon: Bot },
  { name: 'Claude', role: 'Code Architecture & Reasoning', icon: Cpu },
  { name: 'VS Code & Git/GitHub', role: 'Daily Editor & Version Control', icon: Terminal },
  { name: 'Supabase & Netlify', role: 'Backend Database & Cloud Hosting', icon: Wrench },
];

export default function SkillsSection() {
  const marqueeItems = [...portfolioData.marqueeTech, ...portfolioData.marqueeTech];

  return (
    <section
      id="skills"
      className="py-24 bg-slate-50 dark:bg-[#0E1526] border-y border-slate-200/80 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills & Stack"
          title="Tools & technologies I work with."
          subtitle="A balanced toolkit spanning programming languages, frameworks, databases, and modern AI-augmented tools."
        />

        {/* 3D Perspective Flip-In Cards with Blue Progress Bars */}
        <div className="grid md:grid-cols-3 gap-6" style={{ perspective: 1000 }}>
          {portfolioData.skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, rotateX: 14, scale: 0.95, y: 24 }}
              whileInView={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="p-6 rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md hover:border-blue-200 dark:hover:border-blue-500/40 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                  {category.title}
                </h3>
                <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30">
                  {category.skills.length} skills
                </span>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, sIdx) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-slate-800 dark:text-slate-200 font-medium">{skill.name}</span>
                      <span className="text-blue-600 dark:text-blue-400 font-mono text-xs font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.15 + sIdx * 0.08,
                          ease: 'easeOut',
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 dark:from-blue-500 dark:to-sky-400"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dedicated AI & Daily Workflow Tools Block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400 font-semibold">
                AI &amp; Workflow Tools
              </p>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white mt-0.5">
                Tools I use daily to build &amp; ship faster
              </h3>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              AI-Augmented Engineering
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {dailyTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="p-4 rounded-xl bg-slate-50/80 dark:bg-[#0D1526] hover:bg-blue-50/50 dark:hover:bg-[#16223D] border border-slate-200 dark:border-slate-800 hover:border-blue-200 dark:hover:border-blue-500/40 transition-colors flex flex-col gap-2"
                >
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <p className="font-display font-bold text-sm text-slate-900 dark:text-white">
                    {tool.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                    {tool.role}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Clean Tech Marquee Strip */}
        <div className="mt-12 relative overflow-hidden py-3">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-slate-50 dark:from-[#0E1526] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-slate-50 dark:from-[#0E1526] to-transparent z-10" />

          <div className="animate-marquee gap-3">
            {marqueeItems.map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="mx-1.5 px-4 py-2 rounded-lg bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 text-sm font-mono text-slate-700 dark:text-slate-300 shadow-2xs whitespace-nowrap"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
