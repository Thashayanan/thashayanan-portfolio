import { motion } from 'framer-motion';
import {
  Bot,
  ClipboardCheck,
  Code2,
  Database,
  Layout,
  Network,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { SectionTitle } from '@/components/SectionTitle';

const icons: Record<string, LucideIcon> = {
  Code2,
  ClipboardCheck,
  Bot,
  Network,
  Database,
  Wrench,
  Layout,
};

export function Skills() {
  return (
    <section id="skills" className="bg-ink-900/60 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="02 · SKILLS"
          title="Technical Skills"
          description="Tools and techniques I use to test, automate and build software."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => {
            const Icon = icons[category.icon] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
                className="card-surface p-6 hover:border-accent/40"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="font-display font-semibold">{category.label}</h3>
                </div>
                <ul className="mt-5 space-y-3">
                  {category.skills.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-neutral-300">{skill.name}</span>
                        <span className="muted font-mono text-xs">{skill.level}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-ink-700/70">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.8, delay: 0.2 }}
                          className="h-full rounded-full bg-accent"
                          role="progressbar"
                          aria-valuenow={skill.level}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label={`${skill.name} proficiency`}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
