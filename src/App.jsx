import React, { useEffect, useState } from 'react';
import { useHashRoute } from './hooks/useHashRoute.js';
import { useI18n } from './hooks/useI18n.js';
import { useBgm } from './hooks/useBgm.js';
import Masthead from './components/Masthead.jsx';
import HomeView from './components/HomeView.jsx';
import DomainPage from './components/DomainPage.jsx';
import ArchitecturePage from './components/ArchitecturePage.jsx';
import ResumePage from './components/ResumePage.jsx';
import CommandModal from './components/CommandModal.jsx';
import ContactModal from './components/ContactModal.jsx';
import Colophon from './components/Colophon.jsx';

export default function App() {
  const { route, navigate } = useHashRoute();
  const { lang, toggleLang, t } = useI18n();
  const { audioEnabled, audioLoading, trackTitle, toggleAudio } = useBgm(route.view !== 'home');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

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
        {route.view === 'architecture' && (
          <ArchitecturePage lang={lang} t={t} navigate={navigate} />
        )}
        {route.view === 'resume' && (
          <ResumePage
            t={t}
            navigate={navigate}
            onOpenContact={() => setContactOpen(true)}
          />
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
