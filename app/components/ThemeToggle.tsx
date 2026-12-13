'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ResolvedTheme = 'light' | 'dark';

const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#f6f3ec',
  dark: '#0d0f12',
};

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function readStoredThemePreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const stored = localStorage.getItem('color-scheme');
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Storage unavailable or blocked; fall back to system preference
  }
  return 'system';
}

export function applyThemePreference(pref: ThemePreference, persist = true): ResolvedTheme {
  const sys = getSystemTheme();
  const resolved: ResolvedTheme = pref === 'system' ? sys : pref;

  if (persist && typeof window !== 'undefined') {
    try {
      if (pref === 'system') {
        localStorage.removeItem('color-scheme');
      } else {
        localStorage.setItem('color-scheme', pref);
      }
    } catch {
      // Ignore storage write failures; DOM state still updates
    }
  }

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute('content', pref === 'system' ? 'light dark' : pref);
  }

  if (pref === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset.theme = pref;
  }

  // Sync theme-color meta tags so mobile browser chrome matches explicit overrides
  const themeColorMetas = document.querySelectorAll('meta[name="theme-color"]');
  themeColorMetas.forEach((meta) => {
    if (pref === 'system') {
      const media = meta.getAttribute('media') || '';
      if (media.includes('light')) meta.setAttribute('content', THEME_COLORS.light);
      else if (media.includes('dark')) meta.setAttribute('content', THEME_COLORS.dark);
    } else {
      meta.setAttribute('content', THEME_COLORS[resolved]);
    }
  });

  return resolved;
}

export default function ThemeToggle() {
  const [preference, setPreference] = useState<ThemePreference>('system');
  const [resolved, setResolved] = useState<ResolvedTheme>('dark');
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
    const initialPref = readStoredThemePreference();
    setPreference(initialPref);
    setResolved(applyThemePreference(initialPref, false));

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSystemChange = () => {
      const currentPref = readStoredThemePreference();
      setPreference(currentPref);
      setResolved(applyThemePreference(currentPref, false));
    };

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'color-scheme') {
        const nextPref: ThemePreference =
          e.newValue === 'light' || e.newValue === 'dark' ? e.newValue : 'system';
        setPreference(nextPref);
        setResolved(applyThemePreference(nextPref, false));
      }
    };

    const onCustomThemeEvent = (e: Event) => {
      const detail = (e as CustomEvent<{ preference?: ThemePreference }>).detail;
      const nextPref = detail?.preference ?? readStoredThemePreference();
      setPreference(nextPref);
      setResolved(applyThemePreference(nextPref, false));
    };

    mq.addEventListener('change', onSystemChange);
    window.addEventListener('storage', onStorage);
    window.addEventListener('rafi-theme-change', onCustomThemeEvent);
    return () => {
      mq.removeEventListener('change', onSystemChange);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('rafi-theme-change', onCustomThemeEvent);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (e: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const choosePreference = (next: ThemePreference) => {
    const nextResolved = applyThemePreference(next, true);
    setPreference(next);
    setResolved(nextResolved);
    setMenuOpen(false);
    window.dispatchEvent(
      new CustomEvent('rafi-theme-change', { detail: { preference: next } })
    );
    triggerRef.current?.focus();
  };

  const options: { id: ThemePreference; label: string; detail: string; icon: React.ReactNode }[] = [
    {
      id: 'system',
      label: 'System',
      detail: `Matches OS (${mounted ? (getSystemTheme() === 'dark' ? 'Dark' : 'Light') : 'Auto'})`,
      icon: <Monitor size={14} strokeWidth={1.6} aria-hidden="true" />,
    },
    {
      id: 'light',
      label: 'Light',
      detail: 'Warm archival paper',
      icon: <Sun size={14} strokeWidth={1.6} aria-hidden="true" />,
    },
    {
      id: 'dark',
      label: 'Dark',
      detail: 'Deep archival ink',
      icon: <Moon size={14} strokeWidth={1.6} aria-hidden="true" />,
    },
  ];

  const triggerLabel = mounted
    ? `Color theme (${preference === 'system' ? `System · ${resolved}` : preference})`
    : 'Color theme';

  return (
    <div ref={wrapperRef} className="theme-switcher">
      <button
        ref={triggerRef}
        type="button"
        className="icon-btn"
        aria-label={triggerLabel}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        title={triggerLabel}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {mounted && resolved === 'light' ? (
          <Sun size={16} strokeWidth={1.6} aria-hidden="true" />
        ) : (
          <Moon size={16} strokeWidth={1.6} aria-hidden="true" />
        )}
      </button>

      {menuOpen && (
        <div
          id={menuId}
          className="theme-menu"
          role="radiogroup"
          aria-label="Choose color theme"
        >
          {options.map((opt) => {
            const checked = preference === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={checked}
                className={`theme-option ${checked ? 'is-active' : ''}`}
                onClick={() => choosePreference(opt.id)}
              >
                <span className="theme-option-icon">{opt.icon}</span>
                <span className="theme-option-text">
                  <strong>{opt.label}</strong>
                  <small>{opt.detail}</small>
                </span>
                {checked && <Check size={14} className="theme-option-check" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
