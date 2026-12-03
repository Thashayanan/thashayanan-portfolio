import { motion } from 'framer-motion';
import { Sparkles, Target, GraduationCap } from 'lucide-react';
import { profile } from '@/data/profile';
import { SectionTitle } from '@/components/SectionTitle';

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="01 · ABOUT"
          title="About Me"
          description="A short introduction to who I am, what I care about, and where I'm heading."
        />

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.4fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="card-surface p-8"
          >
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/10 font-display text-2xl font-bold text-accent">
              {profile.initials}
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold">{profile.name}</h3>
            <p className="muted mt-1 text-sm">{profile.title}</p>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="font-medium text-accent">Academic background</dt>
                <dd className="muted mt-1 leading-relaxed">
                  Computer Science graduate with coursework across software engineering,
                  databases and machine learning.
                </dd>
              </div>
              <div>
                <dt className="font-medium text-accent">Based in</dt>
                <dd className="muted mt-1">{profile.location}</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="card-surface p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Sparkles size={18} className="text-accent" aria-hidden /> Biography
              </h3>
              <p className="muted mt-3 leading-relaxed">{profile.about.biography}</p>
            </div>

            <div className="card-surface p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <Target size={18} className="text-accent" aria-hidden /> Interests
              </h3>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {profile.about.interests.map((interest) => (
                  <li key={interest} className="muted flex items-start gap-2 text-sm">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {interest}
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-surface p-6">
              <h3 className="flex items-center gap-2 font-semibold">
                <GraduationCap size={18} className="text-accent" aria-hidden /> Career objective
              </h3>
              <p className="muted mt-3 leading-relaxed">{profile.about.objective}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
