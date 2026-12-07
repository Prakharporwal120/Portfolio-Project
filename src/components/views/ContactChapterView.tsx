import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { CONTACT_INFO, TabId } from '../../data/portfolio';
import { EDITORIAL_EASE } from '../Reveal';
import { ChapterPager } from './ChapterPager';

interface ContactChapterViewProps {
  onNavigate: (tab: TabId) => void;
}

/**
 * Dedicated CONTACT interface: Two-Tone Deep Espresso & Warm Ivory Private Concierge Salon
 */
export function ContactChapterView({ onNavigate }: ContactChapterViewProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [inquiryType, setInquiryType] = useState('Event Collaboration');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`;
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `${inquiryType}${senderName ? ` — from ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      message ||
        'Hello Bhuvi,\n\nI would love to connect with you regarding an upcoming opportunity.'
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-[#F7EED3] text-[#29231F] pt-28 sm:pt-32">
      <section className="mx-auto max-w-7xl px-6 pb-20 sm:px-10 lg:px-14">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
          className="mb-10 flex items-center gap-3"
        >
          <span className="h-px w-8 bg-[#B47A5E]" />
          <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B47A5E]">
            Chapter 05 · Private Concierge Salon
          </span>
        </motion.div>

        {/* Two-Tone Split Salon Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE }}
          className="grid grid-cols-1 overflow-hidden border border-[#29231F]/20 shadow-[0_30px_80px_rgba(41,35,31,0.12)] lg:grid-cols-12"
        >
          {/* Left Deep Espresso Panel */}
          <div className="flex flex-col justify-between bg-[#29231F] p-8 text-[#FFFDF9] sm:p-12 lg:col-span-6 lg:p-14">
            <div>
              <h1 className="font-serif text-4xl font-normal leading-[1.08] sm:text-5xl lg:text-6xl">
                Let&apos;s Create Something{' '}
                <span className="italic font-light text-[#C9AE82]">Unforgettable.</span>
              </h1>

              <p className="mt-6 max-w-md text-[15px] font-light leading-[1.85] text-[#E8DCCB]/85">
                Have an event, creative collaboration, or opportunity in mind? I&apos;d love to
                connect and explore possibilities.
              </p>

              <div className="mt-10 space-y-6 border-t border-[#B69A70]/30 pt-8">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C9AE82]">
                    Direct Email
                  </span>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-serif text-2xl text-[#FFFDF9] transition-colors hover:text-[#C9AE82] break-all"
                    >
                      {CONTACT_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex cursor-pointer items-center gap-1.5 border border-[#B69A70]/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#E8DCCB] transition-colors hover:border-[#C9AE82]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#C9AE82]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C9AE82]">
                    Telephone
                  </span>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="mt-1.5 inline-flex items-center gap-2.5 font-serif text-2xl text-[#FFFDF9] transition-colors hover:text-[#C9AE82]"
                  >
                    <Phone className="h-4 w-4 text-[#C9AE82]" strokeWidth={1.4} />
                    <span>{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap gap-4 pt-6 border-t border-[#B69A70]/20">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-2.5 bg-[#FFFDF9] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#29231F] transition-colors hover:bg-[#E8DCCB]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.4} />
                <span>Email Me</span>
              </a>
            </div>
          </div>

          {/* Right Cream Embedded Composer */}
          <div className="bg-[#FAF3DF] p-8 sm:p-12 lg:col-span-6 lg:p-14">
            <span className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B47A5E]">
              Compose an Inquiry
            </span>
            <h2 className="mt-2 font-serif text-3xl text-[#29231F]">Let&apos;s Connect</h2>

            <form onSubmit={handleComposeSubmit} className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="salonSenderName"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F]/70"
                >
                  Your Name
                </label>
                <input
                  id="salonSenderName"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Enter your name or organization"
                  className="mt-2 w-full border border-[#29231F]/20 bg-[#F7EED3]/60 px-4 py-3.5 text-sm text-[#29231F] placeholder:text-[#29231F]/40 focus:border-[#B47A5E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="salonInquiryType"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F]/70"
                >
                  Inquiry Focus
                </label>
                <select
                  id="salonInquiryType"
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="mt-2 w-full border border-[#29231F]/20 bg-[#F7EED3]/60 px-4 py-3.5 text-sm text-[#29231F] focus:border-[#B47A5E] focus:outline-none"
                >
                  <option value="Event Collaboration">Event Collaboration</option>
                  <option value="Career / Internship Opportunity">
                    Career / Internship Opportunity
                  </option>
                  <option value="Wedding & Celebration Inquiry">
                    Wedding &amp; Celebration Inquiry
                  </option>
                  <option value="General Introduction">General Introduction</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="salonInquiryMessage"
                  className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F]/70"
                >
                  Your Note
                </label>
                <textarea
                  id="salonInquiryMessage"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your event, timeline, or collaboration idea..."
                  className="mt-2 w-full resize-none border border-[#29231F]/20 bg-[#F7EED3]/60 px-4 py-3.5 text-sm text-[#29231F] placeholder:text-[#29231F]/40 focus:border-[#B47A5E] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden bg-[#29231F] px-7 py-4 text-xs font-medium uppercase tracking-[0.22em] text-[#FFFDF9] transition-colors hover:bg-[#3A312C]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#B69A70]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">Send via Email Draft</span>
                <ArrowUpRight className="relative h-4 w-4 text-[#D5C4AE]" />
              </button>
            </form>
          </div>
        </motion.div>
      </section>

      <ChapterPager nextTab="home" nextLabel="Flagship Home" onNavigate={onNavigate} />
    </div>
  );
}
