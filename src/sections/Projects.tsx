import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, BrainCircuit, Github, Layout, Music, Search, type LucideIcon } from 'lucide-react';
import { projectFilters, projects, type Project } from '@/data/projects';
import { SectionTitle } from '@/components/SectionTitle';
import { ProjectModal } from '@/components/ProjectModal';

const icons: Record<string, LucideIcon> = { Bot, BrainCircuit, Music, Layout };

export function Projects() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = filter === 'All' || p.category === filter;
      const matchesQuery =
        q === '' ||
        p.name.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <section id="projects" className="bg-ink-900/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="04 · PROJECTS"
          title="Featured Projects"
          description="A selection of QA automation, machine learning and web development work."
        />

        <div className="mb-8 flex flex-col items-center gap-4">
          <div className="relative w-full max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or technology…"
              aria-label="Search projects"
              className="w-full rounded-xl border border-ink-700/60 bg-ink-850 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-accent/60 focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects">
            {projectFilters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  filter === f
                    ? 'bg-accent text-ink-950'
                    : 'border border-ink-700/60 text-neutral-300 hover:border-accent/50 hover:text-accent'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="muted py-12 text-center">No projects match your search.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project, i) => {
              const Icon = icons[project.icon] ?? Layout;
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="card-surface group flex cursor-pointer flex-col overflow-hidden hover:border-accent/40"
                  onClick={() => setSelected(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  aria-label={`Open details for ${project.name}`}
                >
                  <div
                    className={`flex h-36 items-center justify-center bg-gradient-to-br ${project.accent}`}
                  >
                    <Icon size={44} className="text-accent transition-transform group-hover:scale-110" aria-hidden />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="font-mono text-[11px] tracking-widest text-accent">
                      {project.category.toUpperCase()}
                    </p>
                    <h3 className="mt-1.5 font-display font-semibold">{project.name}</h3>
                    <p className="muted mt-2 line-clamp-2 text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-ink-700/60 px-2 py-0.5 text-[11px] text-neutral-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="muted px-1 py-0.5 text-[11px]">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-ink-700/60 pt-3">
                      <span className="text-xs font-semibold text-accent">View details</span>
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`${project.name} on GitHub`}
                          className="text-neutral-400 transition-colors hover:text-accent"
                        >
                          <Github size={17} />
                        </a>
                      ) : (
                        <span className="muted inline-flex items-center gap-1 text-[11px] italic">
                          <Github size={13} /> Repo soon
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
