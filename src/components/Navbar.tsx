import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, TabId } from '../data/portfolio';
import { EDITORIAL_EASE } from './Reveal';

interface NavbarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  isDarkTheme?: boolean;
}

export function Navbar({ activeTab, onSelectTab, isDarkTheme = false }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, tab: TabId) => {
    e.preventDefault();
    onSelectTab(tab);
    setMobileOpen(false);
  };

  const headerBg = isDarkTheme
    ? scrolled
      ? 'bg-[#211C19]/92 backdrop-blur-md border-b border-[#B69A70]/25 py-4 shadow-[0_8px_30px_rgba(0,0,0,0.28)]'
      : 'bg-[#211C19]/75 backdrop-blur-sm border-b border-[#B69A70]/15 py-5'
    : scrolled
      ? 'bg-[#F7EED3]/94 backdrop-blur-md border-b border-[#29231F]/15 py-4 shadow-[0_8px_30px_rgba(41,35,31,0.05)]'
      : 'bg-transparent py-6';

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className={`group flex items-baseline gap-2.5 focus:outline-none transition-colors duration-300 ${
              isDarkTheme ? 'text-[#FFFDF9]' : 'text-[#29231F]'
            }`}
          >
            <span className="font-serif text-xl sm:text-2xl font-medium tracking-[0.22em] uppercase">
              Bhuvi Porwal
            </span>
          </a>

          {/* Desktop Navigation with Shared Gold Pill/Underline */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`group relative py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    isDarkTheme
                      ? isActive
                        ? 'text-[#E8DCCB]'
                        : 'text-[#FFFDF9]/65 hover:text-[#FFFDF9]'
                      : isActive
                        ? 'text-[#29231F]'
                        : 'text-[#29231F]/65 hover:text-[#29231F]'
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>

                  {isActive ? (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        isDarkTheme ? 'bg-[#C9AE82]' : 'bg-[#B47A5E]'
                      }`}
                    />
                  ) : (
                    <span
                      className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${
                        isDarkTheme ? 'bg-[#C9AE82]/70' : 'bg-[#B47A5E]/70'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`inline-flex items-center justify-center p-2 md:hidden focus:outline-none transition-colors ${
              isDarkTheme ? 'text-[#FFFDF9]' : 'text-[#29231F]'
            }`}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className={`fixed inset-0 z-[60] flex flex-col justify-between px-8 py-8 md:hidden ${
              isDarkTheme ? 'bg-[#211C19] text-[#FFFDF9]' : 'bg-[#F7EED3] text-[#29231F]'
            }`}
          >
            <div
              className={`flex items-center justify-between border-b pb-5 ${
                isDarkTheme ? 'border-[#B69A70]/30' : 'border-[#D5C4AE]/60'
              }`}
            >
              <span className="font-serif text-xl font-medium tracking-[0.22em] uppercase">
                Bhuvi Porwal
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 focus:outline-none"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="my-auto flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeTab === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.5, ease: EDITORIAL_EASE }}
                    className={`group flex items-baseline justify-between border-b pb-3 ${
                      isDarkTheme ? 'border-[#B69A70]/25' : 'border-[#D5C4AE]/40'
                    }`}
                  >
                    <div>
                      <span
                        className={`font-serif text-3xl font-normal tracking-wide transition-colors ${
                          isActive
                            ? 'italic text-[#B69A70]'
                            : 'group-hover:text-[#B69A70]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`ml-3 text-[10px] uppercase tracking-[0.2em] ${
                          isDarkTheme ? 'text-[#D5C4AE]/70' : 'text-[#29231F]/50'
                        }`}
                      >
                        {item.subtitle}
                      </span>
                    </div>
                    <span className="text-[11px] tracking-[0.2em] text-[#B69A70]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div
              className={`border-t pt-5 text-xs tracking-[0.14em] uppercase ${
                isDarkTheme
                  ? 'border-[#B69A70]/30 text-[#D5C4AE]/70'
                  : 'border-[#D5C4AE]/60 text-[#29231F]/65'
              }`}
            >
              Event Management | Creative Curation
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
