'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type ResolvedTheme = 'light' | 'dark';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getEffectiveTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return getSystemTheme();
}

export function applyThemePreference(next: 'light' | 'dark' | 'system') {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (next === 'system') {
    try {
      localStorage.removeItem('color-scheme');
    } catch {
      // Ignore storage write errors
    }
    if (meta) meta.setAttribute('content', 'light dark');
    document.documentElement.removeAttribute('data-theme');
  } else {
    try {
      localStorage.setItem('color-scheme', next);
    } catch {
      // Ignore storage write errors
    }
    if (meta) meta.setAttribute('content', next);
    document.documentElement.dataset.theme = next;
  }
}

export default function ThemeToggle() {
  const [resolved, setResolved] = useState<ResolvedTheme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setResolved(getEffectiveTheme());

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => setResolved(getEffectiveTheme());
    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const stored = e.newValue;
        applyThemePreference(stored === 'light' || stored === 'dark' ? stored : 'system');
        setResolved(getEffectiveTheme());
      }
    };
    const onCustomThemeEvent = () => setResolved(getEffectiveTheme());

    mq.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    window.addEventListener('rafi-theme-change', onCustomThemeEvent);
    return () => {
      mq.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('rafi-theme-change', onCustomThemeEvent);
    };
  }, []);

  const handleToggle = () => {
    const current = getEffectiveTheme();
    const target: ResolvedTheme = current === 'dark' ? 'light' : 'dark';
    const system = getSystemTheme();
    applyThemePreference(target === system ? 'system' : target);
    setResolved(target);
    window.dispatchEvent(new Event('rafi-theme-change'));
  };

  const label = mounted
    ? resolved === 'dark'
      ? 'Switch to light theme'
      : 'Switch to dark theme'
    : 'Toggle color theme';

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={handleToggle}
      aria-label={label}
      title={label}
    >
      {mounted && resolved === 'light' ? (
        <Moon size={16} strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Sun size={16} strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
