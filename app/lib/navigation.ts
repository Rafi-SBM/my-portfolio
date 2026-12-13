export function decodeHashTarget(rawHash: string): string | null {
  const cleaned = rawHash.replace(/^#/, '').trim();
  if (!cleaned) return null;

  try {
    return decodeURIComponent(cleaned);
  } catch {
    return null;
  }
}

export function navigateToSection(rawHash: string, updateHistory = true): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;

  const targetId = decodeHashTarget(rawHash);
  if (!targetId) return false;

  const targetEl = document.getElementById(targetId);
  if (!targetEl) return false;

  if (updateHistory) {
    const nextHash = `#${encodeURIComponent(targetId)}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const headerOffset = 92;
  const top = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);

  window.scrollTo({
    top,
    behavior: reducedMotion ? 'auto' : 'smooth'
  });

  if (!targetEl.hasAttribute('tabindex')) {
    targetEl.setAttribute('tabindex', '-1');
  }
  targetEl.focus({ preventScroll: true });

  return true;
}
