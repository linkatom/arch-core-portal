import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'arch-core-portal-lang';

export function useI18n() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'zh';
    } catch {
      return 'zh';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures under strict privacy modes
    }
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    document.title =
      lang === 'en'
        ? 'ARCH·CORE — Orbital Atlas'
        : 'ARCH·CORE — 星图';
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const t = useCallback(
    (entry) => {
      if (entry == null) return '';
      if (typeof entry === 'string') return entry;
      return entry[lang] ?? entry.zh ?? entry.en ?? '';
    },
    [lang],
  );

  return { lang, setLang, toggleLang, t };
}
