import React, { useEffect, useState } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useI18n } from './hooks/useI18n.js';
import { useBgm } from './hooks/useBgm.js';
import { CORE, DOMAINS, OWNER, UI } from './data/cosmos.js';
import { NOTES } from './data/notes.js';
import Masthead from './components/Masthead.jsx';
import HomeView from './components/HomeView.jsx';
import DomainPage from './components/DomainPage.jsx';
import ArchitecturePage from './components/ArchitecturePage.jsx';
import ResumePage from './components/ResumePage.jsx';
import NotesPage from './components/NotesPage.jsx';
import WorkPage, { resolveWorkContext } from './components/WorkPage.jsx';
import CommandModal from './components/CommandModal.jsx';
import ContactModal from './components/ContactModal.jsx';
import Colophon from './components/Colophon.jsx';

export default function App() {
  const { route, navigate } = useHashRoute();
  const { lang, toggleLang, t } = useI18n();
  const { audioEnabled, audioLoading, trackTitle, toggleAudio } = useBgm(route.view !== 'home');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  // Sync dynamic document title per route & language
  useEffect(() => {
    const ownerLabel = OWNER.name ? t(OWNER.name) : CORE.codename;
    if (route.view === 'work') {
      const { domain, work } = resolveWorkContext(route.slug);
      if (work && domain) {
        document.title = `${t(work.name)} — ${t(domain.name)} · ${ownerLabel}`;
        return;
      }
    }
    if (route.view === 'domain') {
      const domain = DOMAINS.find((d) => d.slug === route.slug);
      const moon = domain?.moons?.find((m) => m.id === route.itemId);
      if (moon) {
        document.title = `${t(moon.name)} — ${t(domain.name)} · ${ownerLabel}`;
        return;
      }
      if (domain) {
        document.title = `${t(domain.name)} · ${ownerLabel}`;
        return;
      }
    }
    if (route.view === 'architecture') {
      document.title = `${t(UI.nav.architecture)}（${t(UI.arch.title)}）· ${ownerLabel}`;
      return;
    }
    if (route.view === 'resume') {
      document.title = `${t(UI.nav.resume)} · ${ownerLabel}`;
      return;
    }
    if (route.view === 'notes') {
      const note = route.slug ? NOTES.find((n) => n.slug === route.slug) : null;
      document.title = note
        ? `${t(note.title)} · ${ownerLabel}`
        : `${t(UI.nav.notes)} · ${ownerLabel}`;
      return;
    }
    document.title =
      lang === 'en'
        ? `${ownerLabel} — ${t(CORE.index)}`
        : `${ownerLabel} — ${t(CORE.index)}`;
  }, [lang, route, t]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setContactOpen(false);
        setCmdOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
        setContactOpen(false);
      } else if (
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        e.key.toLowerCase() === 'm' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        toggleAudio();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [toggleAudio]);

  return (
    <div className="site-shell">
      <Masthead
        route={route}
        navigate={navigate}
        lang={lang}
        onToggleLang={toggleLang}
        onOpenCmd={() => {
          setContactOpen(false);
          setCmdOpen(true);
        }}
        onOpenContact={() => {
          setCmdOpen(false);
          setContactOpen(true);
        }}
        audioEnabled={audioEnabled}
        audioLoading={audioLoading}
        trackTitle={trackTitle}
        onToggleAudio={toggleAudio}
        t={t}
      />

      <main className="site-main" key={`${route.view}-${route.slug || 'root'}`}>
        {route.view === 'home' && <HomeView lang={lang} t={t} navigate={navigate} />}
        {route.view === 'domain' && (
          <DomainPage
            slug={route.slug}
            itemId={route.itemId}
            lang={lang}
            t={t}
            navigate={navigate}
          />
        )}
        {route.view === 'work' && (
          <WorkPage
            workId={route.slug}
            section={route.section}
            lang={lang}
            t={t}
            navigate={navigate}
          />
        )}
        {route.view === 'architecture' && (
          <ArchitecturePage lang={lang} t={t} navigate={navigate} />
        )}
        {route.view === 'resume' && (
          <ResumePage
            lang={lang}
            t={t}
            navigate={navigate}
            onOpenContact={() => setContactOpen(true)}
          />
        )}
        {route.view === 'notes' && (
          <NotesPage slug={route.slug} lang={lang} t={t} navigate={navigate} />
        )}
      </main>

      {route.view !== 'home' && <Colophon route={route} lang={lang} t={t} />}

      <CommandModal
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        navigate={navigate}
        lang={lang}
        onToggleLang={toggleLang}
        onOpenContact={() => setContactOpen(true)}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        t={t}
      />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        lang={lang}
        t={t}
      />
    </div>
  );
}
