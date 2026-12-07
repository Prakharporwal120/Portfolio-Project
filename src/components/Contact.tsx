import { useState, FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Phone, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolio';
import { EDITORIAL_EASE, EditorialReveal } from './Reveal';

export function Contact() {
  const [modalOpen, setModalOpen] = useState(false);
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
    setModalOpen(false);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-[#D5C4AE]/50 bg-[#E8DCCB]/45 py-24 sm:py-32 lg:py-36"
    >
      {/* Ambient radial champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(182,154,112,0.16)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="relative border border-[#D5C4AE] bg-[#FFFDF9] p-8 sm:p-14 lg:p-20 shadow-[0_28px_70px_rgba(41,35,31,0.06)]">
          {/* Editorial gold corner hairlines */}
          <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-[#B69A70]" />
          <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-[#B69A70]" />
          <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-[#B69A70]" />
          <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-[#B69A70]" />

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <EditorialReveal>
                <div className="mb-5 flex items-center gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A70]">
                    06 — Inquiries
                  </span>
                  <span className="h-px w-10 bg-[#D5C4AE]" />
                </div>

                <h2 className="font-serif text-4xl font-normal leading-[1.1] tracking-[-0.01em] text-[#29231F] sm:text-5xl lg:text-6xl">
                  Let&apos;s Create Something{' '}
                  <span className="italic font-light text-[#9A7D54]">Unforgettable.</span>
                </h2>

                <p className="mt-6 max-w-xl text-[15px] font-light leading-[1.85] text-[#29231F]/80 sm:text-base">
                  Have an event, creative collaboration, or opportunity in mind? I&apos;d love to
                  connect and explore possibilities.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="group relative inline-flex items-center gap-3 overflow-hidden bg-[#29231F] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-all duration-300 hover:bg-[#3A312C]"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#B69A70]/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <Mail className="relative h-4 w-4 text-[#D5C4AE]" strokeWidth={1.5} />
                    <span className="relative">Email Me</span>
                    <ArrowUpRight
                      className="relative h-3.5 w-3.5 text-[#D5C4AE] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex cursor-pointer items-center justify-center border border-[#29231F]/30 bg-transparent px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#29231F] transition-all duration-300 hover:border-[#29231F] hover:bg-[#E8DCCB]/50"
                  >
                    Let&apos;s Connect
                  </button>
                </div>
              </EditorialReveal>
            </div>

            {/* Right Direct Details */}
            <div className="lg:col-span-5">
              <EditorialReveal delay={0.14}>
                <div className="border-t border-[#D5C4AE]/70 pt-8 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-2">
                  <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A70]">
                    Direct Contact
                  </p>

                  <div className="mt-7 space-y-7">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-[#29231F]/55">
                        Email
                      </span>
                      <div className="mt-1.5 flex items-center justify-between gap-3">
                        <a
                          href={`mailto:${CONTACT_INFO.email}`}
                          className="font-serif text-2xl text-[#29231F] transition-colors hover:text-[#9A7D54] break-all sm:text-[1.65rem]"
                        >
                          {CONTACT_INFO.email}
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#D5C4AE] px-2.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#29231F]/75 transition-colors hover:border-[#B69A70] hover:text-[#29231F]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-3 w-3 text-[#9A7D54]" />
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

                    <div className="h-px w-full bg-[#D5C4AE]/50" />

                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-[#29231F]/55">
                        Phone
                      </span>
                      <a
                        href={CONTACT_INFO.phoneHref}
                        className="mt-1.5 inline-flex items-center gap-3 font-serif text-2xl text-[#29231F] transition-colors hover:text-[#9A7D54] sm:text-[1.65rem]"
                      >
                        <Phone className="h-4 w-4 text-[#B69A70]" strokeWidth={1.4} />
                        <span>{CONTACT_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Quick-Connect Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#29231F]/45 px-4 backdrop-blur-sm"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg border border-[#D5C4AE] bg-[#FFFDF9] p-8 sm:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-[#D5C4AE]/60 pb-5">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#B69A70]">
                    Compose Note
                  </span>
                  <h3 className="mt-1 font-serif text-3xl text-[#29231F]">
                    Let&apos;s Connect
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="cursor-pointer p-1.5 text-[#29231F]/70 transition-colors hover:text-[#29231F]"
                >
                  <X className="h-5 w-5" strokeWidth={1.4} />
                </button>
              </div>

              <form onSubmit={handleComposeSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="senderName"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F]/70"
                  >
                    Your Name
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name or organization"
                    className="mt-2 w-full border border-[#D5C4AE] bg-[#F8F5EF]/60 px-4 py-3 text-sm text-[#29231F] placeholder:text-[#29231F]/40 focus:border-[#B69A70] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiryType"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F]/70"
                  >
                    Inquiry Focus
                  </label>
                  <select
                    id="inquiryType"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="mt-2 w-full border border-[#D5C4AE] bg-[#F8F5EF]/60 px-4 py-3 text-sm text-[#29231F] focus:border-[#B69A70] focus:outline-none"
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
                    htmlFor="inquiryMessage"
                    className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#29231F]/70"
                  >
                    Message
                  </label>
                  <textarea
                    id="inquiryMessage"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief note about your event or opportunity..."
                    className="mt-2 w-full resize-none border border-[#D5C4AE] bg-[#F8F5EF]/60 px-4 py-3 text-sm text-[#29231F] placeholder:text-[#29231F]/40 focus:border-[#B69A70] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="text-xs uppercase tracking-[0.18em] text-[#9A7D54] underline-offset-4 hover:underline"
                  >
                    Or call {CONTACT_INFO.phoneDisplay}
                  </a>

                  <button
                    type="submit"
                    className="inline-flex cursor-pointer items-center gap-2.5 bg-[#29231F] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF9] transition-colors hover:bg-[#3F3630]"
                  >
                    <span>Open Email Draft</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D5C4AE]" />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
