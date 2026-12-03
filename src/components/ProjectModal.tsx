import { GraduationCap, Github as GithubIcon, Globe } from 'lucide-react';
import { Modal } from './Modal';
import type { Project } from '@/data/projects';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Modal open onClose={onClose} title={project.name}>
      <p className="muted leading-relaxed">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-lg bg-ink-700/60 px-2.5 py-1 text-xs font-medium text-accent"
          >
            {tech}
          </span>
        ))}
      </div>

      <h4 className="mt-6 font-semibold">Key features</h4>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {project.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm text-neutral-300">
            <GraduationCap size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex gap-3">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-ink-600 px-4 py-2 text-sm font-semibold text-neutral-200 transition-colors hover:border-accent/60 hover:text-accent"
          >
            <GithubIcon size={16} /> GitHub
          </a>
        ) : (
          <span className="muted text-xs italic">Repository link coming soon</span>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-ink-950"
          >
            <Globe size={16} /> Live demo
          </a>
        )}
      </div>
    </Modal>
  );
}
