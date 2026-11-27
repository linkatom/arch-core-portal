import archZh from '../notes/super-agent-architecture.zh.md?raw';
import archEn from '../notes/super-agent-architecture.en.md?raw';
import galaxyZh from '../notes/agent-galaxy-visualization.zh.md?raw';
import galaxyEn from '../notes/agent-galaxy-visualization.en.md?raw';
import designZh from '../notes/portal-design-system.zh.md?raw';
import designEn from '../notes/portal-design-system.en.md?raw';
import { NOTES_META } from './notesMeta.js';

const BODIES = {
  'portal-design-system': { zh: designZh, en: designEn },
  'agent-galaxy-visualization': { zh: galaxyZh, en: galaxyEn },
  'super-agent-architecture': { zh: archZh, en: archEn },
};

export const NOTES = NOTES_META.map((meta) => ({
  ...meta,
  body: BODIES[meta.slug] || { zh: '', en: '' },
}));
