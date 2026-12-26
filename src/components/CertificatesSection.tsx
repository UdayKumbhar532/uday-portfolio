import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  Download,
  ExternalLink,
  Maximize2,
  RotateCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { CertificateItem, portfolioData } from '../data/portfolio';

const accentMap: Record<
  CertificateItem['accentColor'],
  { bar: string; badge: string }
> = {
  emerald: {
    bar: 'bg-emerald-600',
    badge: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-500/30',
  },
  amber: {
    bar: 'bg-amber-500',
    badge: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-500/30',
  },
  blue: {
    bar: 'bg-blue-600',
    badge: 'bg-blue-50 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-500/30',
  },
  indigo: {
    bar: 'bg-indigo-600',
    badge: 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30',
  },
  rose: {
    bar: 'bg-rose-600',
    badge: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-500/30',
  },
};

function HoverFlipCertificateCard({
  cert,
  index,
  onExpand,
}: {
  cert: CertificateItem;
  index: number;
  onExpand: (c: CertificateItem) => void;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const style = accentMap[cert.accentColor];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped((prev) => !prev)}
      className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] h-[360px] cursor-pointer"
      style={{ perspective: 1300 }}
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 24 }}
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT FACE */}
        <div
          className="absolute inset-0 rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col justify-between"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className={`h-1.5 w-full ${style.bar}`} />

          <div className="relative h-44 bg-slate-100 dark:bg-[#0D1526] border-b border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center p-2">
            {cert.image ? (
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-contain rounded-md shadow-2xs"
              />
            ) : (
              <Award className="w-10 h-10 text-blue-600" />
            )}
            <span
              className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold tracking-wider border shadow-2xs ${style.badge}`}
            >
              {cert.badgeText}
            </span>
          </div>

          <div className="p-5 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white leading-snug">
                  {cert.title}
                </h3>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 shrink-0">
                  {cert.date}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                {cert.issuer}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <div className="flex flex-wrap gap-1">
                {cert.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-slate-50 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-600 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400 shrink-0">
                <RotateCw className="w-3 h-3" />
                Hover to Flip
              </span>
            </div>
          </div>
        </div>

        {/* BACK FACE */}
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#16223D] text-white border border-blue-500/30 shadow-xl overflow-hidden flex flex-col justify-between p-6"
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div className={`absolute top-0 inset-x-0 h-1.5 ${style.bar}`} />

          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400">
                Verified Credential
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                {cert.date}
              </span>
            </div>

            <div>
              <h4 className="font-display font-bold text-lg text-white leading-snug">
                {cert.title}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {cert.issuer}
              </p>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {cert.summary}
            </p>

            {cert.credentialId && (
              <div className="px-3 py-2 rounded-lg bg-[#0B1120]/80 border border-slate-700/80 text-[11px] font-mono text-slate-200 break-all">
                ID: {cert.credentialId}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onExpand(cert);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white text-slate-900 hover:bg-blue-50 text-xs font-semibold transition cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-blue-600" />
                View Original
              </button>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                >
                  Verify
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {cert.pdfUrl && (
              <a
                href={cert.pdfUrl}
                download
                onClick={(e) => e.stopPropagation()}
                aria-label={`Download ${cert.title} PDF`}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
              >
                <Download className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function CertificatesSection() {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="py-24 bg-slate-50/70 dark:bg-[#0B1120] border-t border-slate-200/80 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Certificates & Credentials"
          title="Verified certifications & original copies."
          subtitle="Hover over any card to flip it automatically—and click 'View Original' to inspect or download the full certificate."
        />

        <div className="flex flex-wrap justify-center gap-6">
          {portfolioData.certificates.map((cert, idx) => (
            <HoverFlipCertificateCard
              key={cert.id}
              cert={cert}
              index={idx}
              onExpand={setActiveCert}
            />
          ))}
        </div>
      </div>

      {/* Full Original Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-2xl bg-white dark:bg-[#111A2E] border border-slate-200 dark:border-slate-700 p-5 sm:p-7 shadow-2xl relative space-y-4"
            >
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">
                  {activeCert.badgeText} • {activeCert.date}
                </span>
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                  {activeCert.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">{activeCert.issuer}</p>
              </div>

              <div className="rounded-xl bg-slate-100 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[60vh] flex items-center justify-center p-2">
                {activeCert.image ? (
                  <img
                    src={activeCert.image}
                    alt={`${activeCert.title} original certificate`}
                    className="max-h-[56vh] w-auto object-contain rounded-md shadow-xs"
                  />
                ) : (
                  <Award className="w-14 h-14 text-blue-600" />
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                {activeCert.credentialId && (
                  <span className="text-xs font-mono text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-[#0D1526] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
                    ID: {activeCert.credentialId}
                  </span>
                )}

                <div className="flex items-center gap-2.5 ml-auto">
                  {activeCert.pdfUrl && (
                    <a
                      href={activeCert.pdfUrl}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-xs transition"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download PDF
                    </a>
                  )}
                  {activeCert.credentialUrl && (
                    <a
                      href={activeCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-xs transition"
                    >
                      Verify Credential
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
