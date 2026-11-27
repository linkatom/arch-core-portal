import { useCallback, useEffect, useState } from 'react';
import { bgmEngine } from '../audio/bgmEngine.js';

export function useBgm(isReadingView) {
  const [state, setState] = useState(() => bgmEngine.getSnapshot());

  useEffect(() => bgmEngine.subscribe(setState), []);

  useEffect(() => {
    bgmEngine.setReadingMode(Boolean(isReadingView));
  }, [isReadingView]);

  const toggleAudio = useCallback(() => {
    bgmEngine.toggle();
  }, []);

  return {
    audioEnabled: state.enabled,
    audioLoading: state.loading,
    audioMode: state.mode,
    trackTitle: state.title,
    toggleAudio,
  };
}
