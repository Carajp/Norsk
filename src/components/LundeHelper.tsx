import React from 'react';

export type LundeMood = 'idle' | 'happy' | 'encouraging' | 'celebrating';

interface LundeHelperProps {
  mood?: LundeMood;
  message?: string;
  compact?: boolean;
}

export const LundeHelper: React.FC<LundeHelperProps> = ({
  mood = 'idle',
  message,
  compact = false,
}) => {
  const size = compact ? 56 : 70;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: compact ? 12 : 14,
        background: 'linear-gradient(135deg, #E3F1F7 0%, #E3F3EB 100%)',
        border: '1px solid var(--border-soft)',
        borderRadius: 'var(--radius-md)',
        padding: compact ? '10px 14px' : '12px 16px',
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <circle cx="60" cy="64" r="40" fill="#2A3B47" />
        <ellipse cx="60" cy="74" rx="25" ry="26" fill="#FFFDF8" />
        <ellipse cx="46" cy="54" rx="14" ry="13" fill="#FFFDF8" />
        <ellipse cx="74" cy="54" rx="14" ry="13" fill="#FFFDF8" />

        {mood === 'celebrating' ? (
          <>
            <path d="M42 54 Q48 47 54 54" stroke="#1E292E" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M66 54 Q72 47 78 54" stroke="#1E292E" strokeWidth="3.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="48" cy="53" r="4.2" fill="#1E292E" />
            <circle cx="72" cy="53" r="4.2" fill="#1E292E" />
            <circle cx="49.5" cy="51.5" r="1.5" fill="#FFFFFF" />
            <circle cx="73.5" cy="51.5" r="1.5" fill="#FFFFFF" />
          </>
        )}

        {mood === 'happy' || mood === 'celebrating' ? (
          <>
            <circle cx="37" cy="61" r="4.2" fill="#F29B87" opacity="0.75" />
            <circle cx="83" cy="61" r="4.2" fill="#F29B87" opacity="0.75" />
          </>
        ) : null}

        {/* Cute Nordic scarf */}
        <path
          d="M36 74 Q60 84 84 74 L81 82 Q60 91 39 82 Z"
          fill="#2A6F7B"
        />
        <rect x="66" y="77" width="9" height="16" rx="3" fill="#3B8996" />

        <path
          d="M51 60C51 57 69 57 69 60C69 68 64 74 60 74C56 74 51 68 51 60Z"
          fill="#E86F4A"
        />
        <path
          d="M52 60C55 58 65 58 68 60L66 64C62 63 58 63 54 64L52 60Z"
          fill="#F2B84B"
        />
        <ellipse cx="45" cy="99" rx="8" ry="4" fill="#E86F4A" />
        <ellipse cx="75" cy="99" rx="8" ry="4" fill="#E86F4A" />
      </svg>

      {message ? (
        <div style={{ fontSize: compact ? '0.94rem' : '0.98rem', color: 'var(--ink-primary)' }}>
          {message}
        </div>
      ) : null}
    </div>
  );
};
