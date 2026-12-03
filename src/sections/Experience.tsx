import { motion } from 'framer-motion';
import { Briefcase, MapPin, Trophy } from 'lucide-react';
import { experiences } from '@/data/career';
import { SectionTitle } from '@/components/SectionTitle';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="03 · EXPERIENCE"
          title="Professional Experience"
          description="Where I've worked and what I've delivered."
        />

        <div className="relative space-y-8 border-l border-ink-700 pl-6 sm:pl-10">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className="card-surface relative p-6"
            >
              <span
                className="absolute -left-[31px] top-7 flex h-4 w-4 items-center justify-center rounded-full bg-accent ring-4 ring-ink-950 sm:-left-[47px]"
                aria-hidden
              />
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-semibold">{exp.role}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-accent">
                    <span className="inline-flex items-center gap-1">
                      <Briefcase size={14} aria-hidden /> {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={14} aria-hidden /> {exp.location}
                    </span>
                  </p>
                </div>
                <span className="rounded-lg bg-ink-700/60 px-3 py-1 font-mono text-xs">
                  {exp.period}
                </span>
              </div>

              <ul className="muted mt-4 space-y-2 text-sm leading-relaxed">
                {exp.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>

              {exp.achievements.length > 0 && (
                <div className="mt-4 rounded-xl bg-success/5 p-4">
                  <p className="flex items-center gap-2 text-sm font-medium text-success">
                    <Trophy size={15} aria-hidden /> Highlights
                  </p>
                  <ul className="muted mt-2 space-y-1 text-sm">
                    {exp.achievements.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-ink-700/60 px-2.5 py-1 text-xs font-medium text-accent"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
