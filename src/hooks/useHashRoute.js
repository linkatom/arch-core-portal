import { useCallback, useEffect, useState } from 'react';
import { DOMAINS } from '../data/cosmos.js';

function resolveLegacyProjectRoute(projectSlug) {
  for (const domain of DOMAINS) {
    const found = (domain.moons || []).find((m) => m.id === projectSlug);
    if (found) {
      return {
        view: 'work',
        slug: found.id,
        itemId: null,
        section: null,
        hash: `#/work/${found.id}`,
      };
    }
  }
  return { view: 'home', slug: null, itemId: null, section: null, hash: '#/' };
}

function parsePathToRoute(pathname, search = '') {
  const cleaned = String(pathname || '').replace(/\/+$/, '') || '/';
  const segments = cleaned.split('/').filter(Boolean);
  const params = new URLSearchParams(search);
  const itemId = params.get('item') || null;

  if (segments[0] === 'work' && segments[1]) {
    return {
      view: 'work',
      slug: segments[1],
      itemId: null,
      section: params.get('s') || null,
      hash: `#/work/${segments[1]}`,
    };
  }
  if (segments[0] === 'domains' && segments[1]) {
    return {
      view: 'domain',
      slug: segments[1],
      itemId,
      section: null,
      hash: `#/domains/${segments[1]}${itemId ? `?item=${itemId}` : ''}`,
    };
  }
  if (segments[0] === 'architecture') {
    return { view: 'architecture', slug: null, itemId: null, section: null, hash: '#/architecture' };
  }
  if (segments[0] === 'resume') {
    return { view: 'resume', slug: null, itemId: null, section: null, hash: '#/resume' };
  }
  if (segments[0] === 'notes') {
    return {
      view: 'notes',
      slug: segments[1] || null,
      itemId: null,
      section: null,
      hash: segments[1] ? `#/notes/${segments[1]}` : '#/notes',
    };
  }
  return { view: 'home', slug: null, itemId: null, section: null, hash: '#/' };
}

function parseHash(rawHash) {
  const cleaned = String(rawHash || '').replace(/^#/, '');
  if (!cleaned) {
    return parsePathToRoute(window.location.pathname, window.location.search);
  }
  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const normalized = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const segments = normalized.split('/').filter(Boolean);
  const params = new URLSearchParams(rawQuery);
  const itemId = params.get('item') || null;

  if (segments[0] === 'work' && segments[1]) {
    return {
      view: 'work',
      slug: segments[1],
      itemId: null,
      section: params.get('s') || null,
      hash: `#/work/${segments[1]}${params.get('s') ? `?s=${params.get('s')}` : ''}`,
    };
  }
  if (segments[0] === 'domains' && segments[1]) {
    return {
      view: 'domain',
      slug: segments[1],
      itemId,
      section: null,
      hash: `#/domains/${segments[1]}${itemId ? `?item=${itemId}` : ''}`,
    };
  }
  if (segments[0] === 'projects' && segments[1]) {
    return resolveLegacyProjectRoute(segments[1]);
  }
  if (segments[0] === 'architecture') {
    return { view: 'architecture', slug: null, itemId: null, section: null, hash: '#/architecture' };
  }
  if (segments[0] === 'resume') {
    return { view: 'resume', slug: null, itemId: null, section: null, hash: '#/resume' };
  }
  if (segments[0] === 'notes') {
    return {
      view: 'notes',
      slug: segments[1] || null,
      itemId: null,
      section: null,
      hash: segments[1] ? `#/notes/${segments[1]}` : '#/notes',
    };
  }
  return { view: 'home', slug: null, itemId: null, section: null, hash: '#/' };
}

/**
 * Two-tier hash router (`#/` <-> `#/domains/:slug?item=...`, `#/architecture`, `#/resume`)
 * keeps CloudBase static subpaths (/earth-hypervolume/, /office/) isolated without server rewrites.
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash(window.location.hash);
      setRoute((prev) => {
        // Avoid jarring scroll-to-top when switching moons inside the same Domain page
        if (!(prev.view === 'domain' && next.view === 'domain' && prev.slug === next.slug)) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return next;
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((targetHash) => {
    const next = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
    // When user navigated to a prerendered path like /domains/simulation/ directly,
    // reset pathname cleanly when clicking inside the SPA so URL and hash stay tidy.
    if (window.location.pathname !== '/' && window.location.pathname !== '/index.html') {
      window.history.replaceState(null, '', `/${next}`);
      setRoute(parseHash(next));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (window.location.hash === next) {
      setRoute(parseHash(next));
      return;
    }
    window.location.hash = next;
  }, []);

  return { route, navigate };
}
