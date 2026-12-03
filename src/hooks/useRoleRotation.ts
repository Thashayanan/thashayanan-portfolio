import { useEffect, useState } from 'react';

const words = ['QA Engineer', 'Automation Tester', 'Software Developer'];

export function useRoleRotation() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index];
    const done = !deleting && text === current;
    const empty = deleting && text === '';

    let delay = deleting ? 40 : 90;
    if (done) delay = 1800;
    if (empty) delay = 300;

    const timer = setTimeout(() => {
      if (done) {
        setDeleting(true);
      } else if (empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index]);

  return text;
}
