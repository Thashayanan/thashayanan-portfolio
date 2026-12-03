import { motion } from 'framer-motion';
import { Download, FolderKanban, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '@/data/profile';
import { useRoleRotation } from '@/hooks/useRoleRotation';
import { ButtonLink } from '@/components/Button';

export function Hero() {
  const role = useRoleRotation();

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="hero-grid absolute inset-0 -z-10" aria-hidden />
      <div
        className="absolute left-1/2 top-0 -z-10 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl animate-pulse-slow"
        aria-hidden
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="font-mono text-sm font-medium tracking-widest text-accent">
            HI, I&apos;M
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl text-balance">
            Thashayanan Thileepan
          </h1>
          <p className="mt-4 flex min-h-[2rem] items-center font-mono text-lg text-accent sm:text-xl" aria-live="polite">
            {role}
            <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent" aria-hidden>&nbsp;</span>
          </p>
          <p className="muted mt-5 max-w-xl leading-relaxed">{profile.introduction}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-neutral-400">
            <MapPin size={15} className="text-accent" aria-hidden /> {profile.location}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              <FolderKanban size={17} aria-hidden /> View Projects
            </ButtonLink>
            <ButtonLink href={profile.resumePath} variant="outline" download>
              <Download size={17} aria-hidden /> Download CV
            </ButtonLink>
            <ButtonLink href="#contact" variant="outline">
              <Mail size={17} aria-hidden /> Contact Me
            </ButtonLink>
          </div>

          <div className="mt-6 flex gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-neutral-400 transition-colors hover:text-accent"
            >
              <Github size={22} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-neutral-400 transition-colors hover:text-accent"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="mx-auto w-full max-w-xs lg:max-w-sm"
        >
          <div className="relative">
            <div
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/30 via-transparent to-transparent blur-xl"
              aria-hidden
            />
            <div className="card-surface relative flex aspect-square flex-col items-center justify-center gap-4 rounded-3xl p-8 text-center">
              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-accent/10 font-display text-4xl font-bold text-accent ring-2 ring-accent/40">
                {profile.initials}
              </div>
              <p className="font-display font-semibold">{profile.name}</p>
              <p className="muted text-sm">{profile.title}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
