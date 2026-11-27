import React from 'react';

/**
 * Renders plain copy from cosmos.js, turning `backtick` spans into
 * mono inline-code marks (paths, formats, sub-routes) instead of raw backticks.
 */
export default function RichText({ text }) {
  if (!text) return null;
  const parts = String(text).split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="inline-code">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}
