import { useEffect, useRef, useState } from 'react';
import { ChevronDown, TerminalSquare } from 'lucide-react';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { skillCategories } from '@/data/skills';
import { experiences } from '@/data/career';

interface Line {
  kind: 'input' | 'output' | 'error';
  text: string;
}

const COMMANDS = ['help', 'about', 'skills', 'projects', 'experience', 'contact', 'clear'] as const;

const helpText = [
  'Available commands:',
  ...COMMANDS.map((c) => `  ${c}`),
].join('\n');

function buildResponse(cmd: string): string {
  switch (cmd) {
    case 'help':
      return helpText;
    case 'about':
      return `${profile.name} — ${profile.title}\n${profile.introduction}`;
    case 'skills': {
      return skillCategories
        .map((c) => `${c.label}:\n${c.skills.map((s) => `  · ${s.name}`).join('\n')}`)
        .join('\n');
    }
    case 'projects':
      return projects
        .map((p) => `${p.id}  ${p.name} [${p.category}]`)
        .join('\n');
    case 'experience':
      return experiences
        .map((e) => `${e.role} @ ${e.company} (${e.period})`)
        .join('\n');
    case 'contact':
      return `Email: ${profile.email}\nGitHub: ${profile.github}\nLinkedIn: ${profile.linkedin}`;
    case 'clear':
      return '';
    default:
      return `Unknown command: ${cmd}. Type "help" to see available commands.`;
  }
}

export function DeveloperTerminal() {
  const [lines, setLines] = useState<Line[]>([
    {
      kind: 'output',
      text: `Thashayanan's portfolio terminal — type "help" to get started.`,
    },
  ]);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines, open]);

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setHistory((h) => [cmd, ...h].slice(0, 50));
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setLines([]);
      setValue('');
      return;
    }

    const response = buildResponse(cmd);
    setLines((prev) => [
      ...prev,
      { kind: 'input', text: raw },
      response
        ? { kind: 'output', text: response }
        : { kind: 'error', text: `Unknown command: ${cmd}. Type "help" to see available commands.` },
    ]);
    setValue('');
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      run(value);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const next = Math.min(historyIndex + 1, history.length - 1);
        setHistoryIndex(next);
        setValue(history[next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = historyIndex - 1;
      if (next >= 0) {
        setHistoryIndex(next);
        setValue(history[next]);
      } else {
        setHistoryIndex(-1);
        setValue('');
      }
    }
  };

  return (
    <section id="terminal" className="bg-ink-900/60 py-20 sm:py-28" aria-label="Developer terminal">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="font-mono text-sm font-medium tracking-widest text-accent">BONUS · TERMINAL</p>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Developer Terminal</h2>
          <p className="muted mx-auto mt-3 max-w-lg text-sm leading-relaxed">
            Explore my portfolio the developer way — a small command line with commands like help,
            skills and projects.
          </p>
        </div>

        <div className="card-surface mt-8 overflow-hidden">
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="terminal-body"
            className="flex w-full items-center gap-2 border-b border-ink-700/60 bg-ink-800/60 px-4 py-3 text-sm font-medium text-neutral-300 hover:text-accent"
          >
            <TerminalSquare size={16} className="text-accent" aria-hidden />
            thashayanan@portfolio ~
            <ChevronDown
              size={16}
              className={`ml-auto transition-transform ${open ? 'rotate-180' : ''}`}
              aria-hidden
            />
          </button>

          {open && (
            <div id="terminal-body" ref={bodyRef} className="max-h-80 overflow-y-auto bg-ink-950/90 p-4 font-mono text-xs leading-relaxed">
              {lines.map((line, i) => (
                <div key={i} className={line.kind === 'error' ? 'text-error whitespace-pre-wrap' : 'text-neutral-300 whitespace-pre-wrap'}>
                  {line.kind === 'input' ? (
                    <span>
                      <span className="text-accent">➜</span> {line.text}
                    </span>
                  ) : (
                    line.text
                  )}
                </div>
              ))}
              <div className="mt-2 flex items-center gap-2">
                <span className="text-accent" aria-hidden>➜</span>
                <label htmlFor="terminal-input" className="sr-only">Terminal command</label>
                <input
                  id="terminal-input"
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder='Type "help" and press Enter'
                  className="w-full bg-transparent text-neutral-200 placeholder:text-neutral-600 focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
