import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { navLinks, profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sectionIds = navLinks.map((l) => l.id);
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-ink-700/60 bg-ink-950/85 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main navigation">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          <span className="text-accent">&lt;</span>
          {profile.shortName}
          <span className="text-accent"> /&gt;</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={`rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active === link.id
                    ? 'text-accent'
                    : 'text-neutral-300 hover:text-accent'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={profile.resumePath}
            download
            className="hidden items-center gap-1.5 rounded-xl bg-accent px-3.5 py-2 text-[13px] font-semibold text-ink-950 transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            <Download size={15} aria-hidden /> CV
          </a>
          <button
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="rounded-xl border border-ink-700/60 p-2 text-neutral-300 lg:hidden"
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-ink-700/60 bg-ink-950/95 backdrop-blur-md lg:hidden">
          <ul className="space-y-1 px-4 py-4">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === link.id ? 'true' : undefined}
                  className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    active === link.id
                      ? 'bg-accent/10 text-accent'
                      : 'text-neutral-300 hover:bg-ink-800 hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumePath}
                download
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center gap-2 rounded-lg bg-accent px-3 py-2 text-sm font-semibold text-ink-950"
              >
                <Download size={15} aria-hidden /> Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
