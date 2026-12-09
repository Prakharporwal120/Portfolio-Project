import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HomeFlagshipView } from './components/HomeFlagshipView';
import { Footer } from './components/Footer';
import {
  AmbientGoldDust,
  LuxuryCursor,
  ScrollProgressBar,
} from './components/LuxuryEffects';
import { EDITORIAL_EASE } from './components/Reveal';
import { TabId } from './data/portfolio';
import { AboutChapterView } from './components/views/AboutChapterView';
import { ExperienceChapterView } from './components/views/ExperienceChapterView';
import { ExpertiseChapterView } from './components/views/ExpertiseChapterView';
import { CertificatesChapterView } from './components/views/CertificatesChapterView';
import { ContactChapterView } from './components/views/ContactChapterView';

const VALID_TABS: TabId[] = [
  'home',
  'about',
  'experience',
  'expertise',
  'certificates',
  'contact',
];

function getTabFromHash(): TabId {
  const hash = window.location.hash.replace('#', '') as TabId;
  return VALID_TABS.includes(hash) ? hash : 'home';
}

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>(() =>
    typeof window !== 'undefined' ? getTabFromHash() : 'home'
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(getTabFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((tab: TabId) => {
    setActiveTab(tab);
    const nextHash = `#${tab}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isDarkTheme = activeTab === 'experience';

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`min-h-screen editorial-grain transition-colors duration-500 ${
          isDarkTheme ? 'bg-[#211C19] text-[#FFFDF9]' : 'bg-[#F7EED3] text-[#29231F]'
        }`}
      >
        <ScrollProgressBar />
        <LuxuryCursor />
        <AmbientGoldDust isDarkTheme={isDarkTheme} />
        <Navbar
          activeTab={activeTab}
          onSelectTab={handleNavigate}
          isDarkTheme={isDarkTheme}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="view-home"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <HomeFlagshipView onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activeTab === 'about' && (
              <motion.div
                key="view-about"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <AboutChapterView onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activeTab === 'experience' && (
              <motion.div
                key="view-experience"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <ExperienceChapterView onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activeTab === 'expertise' && (
              <motion.div
                key="view-expertise"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <ExpertiseChapterView onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activeTab === 'certificates' && (
              <motion.div
                key="view-certificates"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <CertificatesChapterView onNavigate={handleNavigate} />
              </motion.div>
            )}

            {activeTab === 'contact' && (
              <motion.div
                key="view-contact"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <ContactChapterView onNavigate={handleNavigate} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer isDarkTheme={isDarkTheme} />
      </div>
    </MotionConfig>
  );
}

export default App;
