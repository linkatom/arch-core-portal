import React from 'react';

/**
 * Status encoded strictly by geometric form:
 * - live:        solid signal/accent dot
 * - active:      solid paper dot
 * - integrating: ring with center dot
 * - planned:     dashed hollow ring
 * - incubating:  dotted hollow ring
 * - archived:    hollow square
 */
export default function StatusMark({ status, size = 10, color }) {
  const accentFill = color || 'var(--signal)';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      className={`status-mark status-${status}`}
      aria-hidden="true"
    >
      {status === 'live' && <circle cx="6" cy="6" r="4" fill={accentFill} />}
      {status === 'active' && <circle cx="6" cy="6" r="3.6" fill="var(--paper)" />}
      {status === 'integrating' && (
        <>
          <circle cx="6" cy="6" r="4.5" fill="none" stroke="var(--paper)" strokeWidth="1" />
          <circle cx="6" cy="6" r="1.8" fill={accentFill} />
        </>
      )}
      {status === 'planned' && (
        <circle
          cx="6"
          cy="6"
          r="4.5"
          fill="none"
          stroke="var(--paper-2)"
          strokeWidth="1"
          strokeDasharray="2.2 2"
        />
      )}
      {status === 'incubating' && (
        <circle
          cx="6"
          cy="6"
          r="4.5"
          fill="none"
          stroke="var(--paper-2)"
          strokeWidth="1"
          strokeDasharray="1.2 2.2"
        />
      )}
      {status === 'archived' && (
        <rect
          x="2.2"
          y="2.2"
          width="7.6"
          height="7.6"
          fill="none"
          stroke="var(--paper-3)"
          strokeWidth="1"
        />
      )}
    </svg>
  );
}
