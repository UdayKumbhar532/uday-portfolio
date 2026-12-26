import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Printer,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import ThemeToggle from './ThemeToggle';

interface ResumePageProps {
  onBack: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function ResumePage({
  onBack,
  theme,
  onToggleTheme,
}: ResumePageProps) {
  const [viewMode, setViewMode] = useState<'original' | 'interactive'>('original');

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0B1120] pt-24 pb-16 px-4 sm:px-6 transition-colors">
      <div className="max-w-4xl mx-auto">
        {/* Top Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#131C31] border border-slate-200 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 text-sm font-medium shadow-2xs transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Portfolio
          </button>

          {/* View Switcher: Original Resume vs Interactive Summary */}
          <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#131C31] border border-slate-200 dark:border-blue-500/25 shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode('original')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                viewMode === 'original'
                  ? 'bg-slate-900 dark:bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Original Resume
            </button>
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                viewMode === 'interactive'
                  ? 'bg-slate-900 dark:bg-blue-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Interactive View
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            {portfolioData.resumeUrl && (
              <a
                href={portfolioData.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-[#131C31] border border-slate-200 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 text-xs sm:text-sm font-medium shadow-2xs transition"
              >
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Open PDF
              </a>
            )}
            <button
              type="button"
              onClick={handlePrintPdf}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-[#131C31] border border-slate-200 dark:border-blue-500/25 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 text-xs sm:text-sm font-medium shadow-2xs transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            {portfolioData.resumeUrl ? (
              <a
                href={portfolioData.resumeUrl}
                download="Uday_Kumbhar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={handlePrintPdf}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Save PDF
              </button>
            )}
          </div>
        </div>

        {/* Original Uploaded Resume Display (Default) */}
        {viewMode === 'original' ? (
          <motion.div
            id="resume-sheet"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white dark:bg-[#131C31] rounded-2xl border border-slate-200 dark:border-blue-500/25 shadow-xl overflow-hidden p-3 sm:p-6"
          >
            <img
              src="/resume/Uday_Kumbhar_Resume.png"
              alt="Uday Kumbhar Original Resume"
              className="w-full h-auto rounded-lg border border-slate-100 select-none"
            />
          </motion.div>
        ) : (
          /* Interactive Web View */
          <motion.article
            id="resume-sheet"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-2xl border border-slate-200 shadow-lg p-7 sm:p-12 space-y-8"
          >
            {/* Header */}
            <header className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900">
                  {portfolioData.name.toUpperCase()}
                </h1>
                <p className="text-sm sm:text-base font-medium text-blue-600 mt-1">
                  {portfolioData.roles.join('  •  ')}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    {portfolioData.socials.phone}
                  </span>
                  <a
                    href={`mailto:${portfolioData.socials.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-blue-600 transition"
                  >
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    {portfolioData.socials.email}
                  </a>
                  <a
                    href={portfolioData.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-blue-600 transition"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-slate-400" />
                    LinkedIn Profile
                  </a>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {portfolioData.location}
                  </span>
                </div>
              </div>
            </header>

            {/* Summary */}
            <section className="space-y-2.5">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">
                Summary
              </h2>
              <div className="space-y-2 text-sm text-slate-700 leading-relaxed">
                {portfolioData.aboutParagraphs.slice(0, 2).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Education
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {portfolioData.timeline
                  .filter((t) => t.type === 'education')
                  .map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-sm text-slate-900">
                          {item.organization}
                        </h3>
                        <span className="text-xs font-mono text-slate-500 shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-700 mt-1">
                        {item.roleOrDegree}
                      </p>
                      {item.score && (
                        <p className="text-xs font-semibold text-blue-600 mt-1.5">
                          {item.score}
                        </p>
                      )}
                    </div>
                  ))}
              </div>
            </section>

            {/* Technical Skills */}
            <section className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">
                Technical Skills
              </h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-900">Languages: </span>
                  <span className="text-slate-700">Python, Java, C, JavaScript</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-900">Web &amp; Frameworks: </span>
                  <span className="text-slate-700">HTML5, CSS3, Django, Flask</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-900">Databases &amp; Tools: </span>
                  <span className="text-slate-700">MySQL, SQL, Git, GitHub, VS Code, XAMPP</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="font-semibold text-slate-900">AI &amp; Concepts: </span>
                  <span className="text-slate-700">
                    Generative AI, ML, Prompt Engineering, DSA, OOP, DBMS, REST APIs
                  </span>
                </div>
              </div>
            </section>

            {/* Featured Projects */}
            <section className="space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                Featured Projects
              </h2>
              {portfolioData.projects.map((proj) => (
                <div
                  key={proj.id}
                  className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base text-slate-900">
                      {proj.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-500">
                      {proj.year}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-blue-600">
                    {proj.role} | {proj.tech.join(', ')}
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {proj.description}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {proj.highlights.map((h) => (
                      <li
                        key={h}
                        className="text-xs sm:text-sm text-slate-700 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            {/* Certifications */}
            <section className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold flex items-center gap-2">
                <Award className="w-4 h-4" />
                Certifications
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {portfolioData.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display font-bold text-sm text-slate-900">
                          {cert.title}
                        </h3>
                        {cert.credentialUrl && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Verify ${cert.title}`}
                            className="text-blue-600 hover:text-blue-800 shrink-0 no-print"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{cert.issuer}</p>
                    </div>
                    <p className="text-xs text-slate-600 mt-2">
                      Skills: {cert.tags.join(' • ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Core Strengths */}
            <section className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-600 font-semibold">
                Core Strengths
              </h2>
              <div className="flex flex-wrap gap-2">
                {portfolioData.coreStrengths.map((strength) => (
                  <span
                    key={strength}
                    className="px-3 py-1 rounded-md bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700"
                  >
                    {strength}
                  </span>
                ))}
              </div>
            </section>
          </motion.article>
        )}
      </div>
    </div>
  );
}
