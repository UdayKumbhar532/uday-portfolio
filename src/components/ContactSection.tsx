import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolio';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setStatus('submitting');
    setFeedback('');

    try {
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.from('contact_messages').insert([
          {
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          },
        ]);
        if (error) throw error;
        setFeedback('Thank you! Your message has been sent successfully.');
      } else {
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
        const body = encodeURIComponent(
          `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
        );
        window.location.href = `mailto:${portfolioData.socials.email}?subject=${subject}&body=${body}`;
        setFeedback(`Opening your email app to send to ${portfolioData.socials.email}.`);
      }
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Could not send message right now. Please try again or email directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-[#0E1526] border-t border-slate-200/80 dark:border-slate-800/80 transition-colors"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's work together."
          subtitle="Have a project, role, or collaboration in mind? Send a direct message below."
        />

        {/* Rising Elevated Card */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl bg-white dark:bg-[#131C31] border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-10 grid md:grid-cols-12 gap-8"
        >
          {/* Left Info */}
          <div className="md:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="inline-block px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-500/15 border border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-mono">
                Direct Inquiry
              </span>
              <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
                Contact Details
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Reach out for internships, full-stack web projects, or AI-augmented collaborations.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <div className="w-9 h-9 rounded-lg bg-slate-50 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span>{portfolioData.socials.email}</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                <div className="w-9 h-9 rounded-lg bg-slate-50 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span>{portfolioData.location}</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-[#0F172A] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@example.com"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-[#0F172A] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or opportunity..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0D1526] border border-slate-200 dark:border-slate-800 focus:bg-white dark:focus:bg-[#0F172A] focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 transition resize-none"
              />
            </div>

            {feedback && (
              <div
                className={`flex items-center gap-2 text-xs px-4 py-3 rounded-lg border ${
                  status === 'error'
                    ? 'bg-rose-50 dark:bg-rose-500/15 border-rose-200 dark:border-rose-500/30 text-rose-700 dark:text-rose-300'
                    : 'bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={status === 'submitting'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white font-semibold text-sm shadow-xs disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
