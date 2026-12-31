import { useEffect, useState } from 'react';
import {
  Brain,
  BookOpen,
  Briefcase,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Sparkles,
  Sun,
  UserRound,
  Users,
} from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

const DOCK_LINKS = [
  { id: 'top', label: 'Home', href: '#top', icon: Home },
  { id: 'about', label: 'About', href: '#about', icon: UserRound },
  { id: 'skills', label: 'Skills', href: '#skills', icon: Brain },
  { id: 'experience', label: 'Journey', href: '#experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', href: '#projects', icon: FolderGit2 },
  { id: 'community', label: 'Community', href: '#community', icon: Users },
  { id: 'impact', label: 'Impact', href: '#impact', icon: Sparkles },
  { id: 'writing', label: 'Writing', href: '#writing', icon: BookOpen },
  { id: 'contact', label: 'Connect', href: '#contact', icon: Mail },
];

export function Navbar({ isDark, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState('top');

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 240) {
        setActiveId('top');
        return;
      }

      const ids = DOCK_LINKS.filter((item) => item.id !== 'top').map((item) => item.id);
      let current = 'top';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.42) {
          current = id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Subtle bottom gradient fade matching ashikpy.xyz */}
      <div
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-28 z-20 bottom-viewport-fade"
        aria-hidden="true"
      />

      {/* Minimal floating bottom dock navigation */}
      <nav
        aria-label="Floating navigation dock"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40"
      >
        <div className="flex items-center gap-0 rounded-full border border-line-strong bg-surface/85 px-1 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.28)] backdrop-blur-xl sm:gap-1 sm:px-2">
          {DOCK_LINKS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-label={item.label}
                title={item.label}
                className={`relative flex items-center gap-1.5 rounded-full px-2 py-2 text-[12px] font-medium transition-all duration-200 sm:px-3 ${
                  isActive
                    ? 'bg-ink text-canvas'
                    : 'text-ink-secondary hover:text-ink hover:bg-pill'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                <span className="hidden sm:inline">{item.label}</span>
              </a>
            );
          })}

          <span className="w-px h-5 bg-line mx-1" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light mode' : 'Dark mode'}
            className="flex items-center justify-center w-8 h-8 rounded-full text-ink-secondary hover:text-ink hover:bg-pill transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </nav>
    </>
  );
}
