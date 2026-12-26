import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import SectionHeading from './SectionHeading';

const faqs = [
  {
    question: 'What technologies do you specialize in?',
    answer:
      'I work primarily with Python, Django, Flask, Java, C, HTML5, CSS3, JavaScript, and MySQL/SQL—alongside modern AI-augmented workflows for rapid prototyping and testing.',
  },
  {
    question: 'How does your AI-augmented software workflow work?',
    answer:
      'I use tools like ChatGPT, Claude, and Google Antigravity for research, ideation, prototyping, debugging, and documentation—always followed by careful human-led code review, integration, and testing.',
  },
  {
    question: 'Are you available for internships or entry-level software roles?',
    answer:
      'Yes! As a final-year B.Tech CSE student (2023–2027) at Bhaskar Engineering College, I am actively open to software engineering, full-stack, and AI-focused internships or full-time opportunities.',
  },
  {
    question: 'Can I view and download your complete resume?',
    answer:
      'Yes—click the Resume button in the top navigation bar (or "View Resume" in the Hero section) to open the dedicated /resume page where you can read or save it as a clean PDF.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Quick Answers"
          title="Frequently asked questions."
          subtitle="Everything recruiters and collaborators usually ask before reaching out."
        />

        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'bg-slate-50/70 border-blue-300 shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="flex items-center gap-3 font-display font-semibold text-sm sm:text-base text-slate-900">
                    <HelpCircle
                      className={`w-4 h-4 shrink-0 ${
                        isOpen ? 'text-blue-600' : 'text-slate-400'
                      }`}
                    />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 sm:px-6 pb-5 pl-12 text-sm text-slate-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
