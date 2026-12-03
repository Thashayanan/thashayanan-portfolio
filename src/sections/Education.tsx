import { motion } from 'framer-motion';
import { Award, BookOpen, CalendarDays } from 'lucide-react';
import { certifications, education } from '@/data/career';
import { SectionTitle } from '@/components/SectionTitle';

export function Education() {
  return (
    <section id="education" className="bg-ink-900/60 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="06 · EDUCATION"
          title="Education"
          description="My academic foundation in  computer science."
        />

        <div className="relative space-y-8 border-l border-ink-700 pl-6 sm:pl-10">
          {education.map((edu, i) => (
            <motion.article
              key={edu.id}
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
                  <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
                    <BookOpen size={18} className="text-accent" aria-hidden /> {edu.degree}
                  </h3>
                  <p className="muted mt-1 text-sm">{edu.institution}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-ink-700/60 px-3 py-1 font-mono text-xs">
                  <CalendarDays size={13} aria-hidden /> {edu.startYear} – {edu.endYear}
                </span>
              </div>
              <p className="mt-4 text-sm font-medium text-accent">Relevant subjects</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {edu.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="rounded-lg bg-ink-700/60 px-2.5 py-1 text-xs text-neutral-300"
                  >
                    {subject}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <div id="certifications" className="mt-20 scroll-mt-24">
          <SectionTitle
            eyebrow="07 · CERTIFICATIONS"
            title="Certifications"
            description="Professional certifications I've earned."
          />
          {certifications.length === 0 ? (
            <div className="card-surface mx-auto flex max-w-xl items-start gap-3 p-6">
              <Award size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <p className="muted text-sm leading-relaxed">
                No certifications listed yet — only genuine, verifiable certifications will be
                shown here. Check back soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {certifications.map((cert) => (
                <article key={cert.id} className="card-surface p-5">
                  <h3 className="font-semibold">{cert.name}</h3>
                  <p className="muted mt-1 text-sm">{cert.issuer}</p>
                  <p className="mt-2 font-mono text-xs text-neutral-400">
                    Issued {cert.issueDate} · ID {cert.credentialId}
                  </p>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-xs font-semibold text-accent hover:underline"
                    >
                      Verify credential
                    </a>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
