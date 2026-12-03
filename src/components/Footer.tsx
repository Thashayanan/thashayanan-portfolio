import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navLinks, profile } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-700/60 bg-ink-950 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold">
              <span className="text-accent">&lt;</span>
              {profile.shortName}
              <span className="text-accent"> /&gt;</span>
            </p>
            <p className="muted mt-1 text-sm">{profile.title}</p>
            <div className="mt-4 flex justify-center gap-4 sm:justify-start">
              <a href={`mailto:${profile.email}`} aria-label="Send email" className="text-neutral-400 hover:text-accent">
                <Mail size={19} />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-neutral-400 hover:text-accent">
                <Github size={19} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-neutral-400 hover:text-accent">
                <Linkedin size={19} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">Quick links</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-1.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="muted mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink-700/60 pt-6 text-xs sm:flex-row">
          <p>© {year} {profile.name}. All rights reserved.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
          >
            <ArrowUp size={14} aria-hidden /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
