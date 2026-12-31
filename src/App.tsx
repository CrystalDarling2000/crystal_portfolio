import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Hero } from './components/Hero';
import { Community } from './components/Community';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { Certifications } from './components/Certifications';
import { Speaking } from './components/Speaking';
import { ContactFooter } from './components/ContactFooter';
import { NoticeToast } from './components/NoticeToast';
import { Writing } from './components/Writing';
import { Sidebar } from './components/Sidebar';

export default function App() {
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = useCallback((message: string) => {
    setNotice(message);
  }, []);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-ink">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-6 px-4 py-4 sm:px-6 sm:py-6 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 lg:px-8 lg:py-8">
          <Sidebar onNotify={showNotice} />
          <main className="min-w-0 pb-20 lg:pb-10">
            <Hero />
            <About />
            <Skills />
            <Timeline />
            <Writing />
            <Community onNotify={showNotice} />
            <Certifications />
            <Speaking />
            <ContactFooter onNotify={showNotice} />
          </main>
        </div>

        <NoticeToast message={notice} onClose={() => setNotice(null)} />
      </div>
    </MotionConfig>
  );
}
