import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

interface TypingLoopProps {
  phrases: string[];
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
}

export function TypingLoop({
  phrases,
  typingSpeedMs = 60,
  deletingSpeedMs = 35,
  pauseMs = 1500,
}: TypingLoopProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const safePhrases = phrases.length > 0 ? phrases : ['Power BI dashboards'];
  const fullAccessibleText = safePhrases.join(', ');

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentPhrase = safePhrases[phraseIdx % safePhrases.length];

    let delay = typingSpeedMs;
    if (!deleting && charCount === currentPhrase.length) {
      delay = pauseMs;
    } else if (deleting && charCount === 0) {
      delay = 220;
    } else if (deleting) {
      delay = deletingSpeedMs;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < currentPhrase.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % safePhrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, phraseIdx, safePhrases, typingSpeedMs, deletingSpeedMs, pauseMs, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <p className="font-mono text-sm leading-relaxed text-[var(--muted)] sm:text-base">
        {safePhrases.join(' · ')}
      </p>
    );
  }

  const currentPhrase = safePhrases[phraseIdx % safePhrases.length];
  const visibleText = currentPhrase.slice(0, charCount);

  return (
    <p className="min-h-[1.75rem] font-mono text-sm leading-relaxed text-[var(--text)] sm:text-base">
      <span className="sr-only">{`Specialties: ${fullAccessibleText}`}</span>
      <span aria-hidden="true" className="text-[var(--accent)]">
        &gt;{' '}
      </span>
      <span aria-hidden="true">{visibleText}</span>
      <span
        aria-hidden="true"
        className="animate-cursor-blink ml-1 inline-block h-4 w-2 align-middle bg-[var(--accent)]"
      />
    </p>
  );
}
