import React from 'react';

export type LundeMood = 'idle' | 'happy' | 'encouraging' | 'celebrating';

interface LundeHelperProps {
  mood?: LundeMood;
  message?: string;
  compact?: boolean;
  facing?: 'right' | 'left';
}

export const LundeHelper: React.FC<LundeHelperProps> = ({
  message,
  compact = false,
  facing = 'right',
}) => {
  const avatarSize = compact ? 52 : 64;
  const imgSrc = facing === 'left' ? './lunde-puffin-left.png' : './lunde-puffin.png';

  return (
    <div className={compact ? 'lunde-helper lunde-helper--compact' : 'lunde-helper'}>
      <div
        className="lunde-avatar-frame"
        style={{
          width: avatarSize,
          height: avatarSize,
        }}
      >
        <img
          src={imgSrc}
          alt=""
          aria-hidden="true"
          width={avatarSize}
          height={avatarSize}
          className="lunde-avatar-img"
        />
      </div>

      {message ? <div className="lunde-helper-msg">{message}</div> : null}
    </div>
  );
};
