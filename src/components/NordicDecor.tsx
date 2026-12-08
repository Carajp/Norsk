import React from 'react';

interface NordicDecorProps {
  accentColor: string;
}

/**
 * Gentle Scandinavian fjord, cabin, and wildflower decorative motif.
 */
export const NordicDecor: React.FC<NordicDecorProps> = ({ accentColor }) => (
  <svg
    viewBox="0 0 260 76"
    fill="none"
    aria-hidden="true"
    style={{ width: 210, height: 62, flexShrink: 0, opacity: 0.92 }}
  >
    {/* Soft sun */}
    <circle cx="218" cy="22" r="13" fill="#F8D488" />
    {/* Distant hills */}
    <path
      d="M0 64 Q48 26 98 54 T192 48 T260 60 L260 76 L0 76 Z"
      fill={accentColor}
      opacity="0.16"
    />
    <path
      d="M18 68 Q75 34 134 58 T242 52 L260 66 L260 76 L0 76 Z"
      fill={accentColor}
      opacity="0.24"
    />
    {/* Little Nordic cabin */}
    <rect x="164" y="42" width="24" height="17" rx="2" fill="#D4653F" />
    <path d="M161 43 L176 31 L191 43 Z" fill="#22323D" />
    <rect x="172" y="49" width="7" height="10" rx="1" fill="#FFFDF8" />
    {/* Pine trees */}
    <path d="M138 59 L145 41 L152 59 Z" fill="#3B7A5A" />
    <path d="M196 59 L202 44 L208 59 Z" fill="#3B7A5A" />
    {/* Wildflower stars */}
    <circle cx="42" cy="46" r="3" fill="#E06D4B" />
    <circle cx="56" cy="54" r="2.5" fill="#F2B84B" />
    <circle cx="72" cy="48" r="2.5" fill="#8D5876" />
  </svg>
);
