import React, { useEffect } from 'react';

export interface LundeMoment {
  kind: 'greeting' | 'milestone';
  imageSrc: string;
  headline: string;
  kicker?: string;
}

interface LundeMomentOverlayProps {
  moment: LundeMoment | null;
  onDismiss: () => void;
  durationMs?: number;
}

export function pickOpeningGreeting(): LundeMoment {
  const showLearn = Math.random() < 0.5;
  if (showLearn) {
    return {
      kind: 'greeting',
      imageSrc: './puffins/puffin-learn.png',
      headline: 'Time to learn?',
    };
  }
  return {
    kind: 'greeting',
    imageSrc: './puffins/puffin-hello.png',
    headline: 'Hello!',
  };
}

export function pickMilestoneCelebration(milestonePoints: number): LundeMoment {
  const formatted = `${milestonePoints.toLocaleString('en-GB')} points!`;
  const showRock = Math.random() < 0.5;
  if (showRock) {
    return {
      kind: 'milestone',
      imageSrc: './puffins/puffin-milestone-rock.png',
      headline: formatted,
    };
  }
  return {
    kind: 'milestone',
    imageSrc: './puffins/puffin-welldone.png',
    kicker: 'Well done!',
    headline: formatted,
  };
}

export const LundeMomentOverlay: React.FC<LundeMomentOverlayProps> = ({
  moment,
  onDismiss,
  durationMs = 3000,
}) => {
  useEffect(() => {
    if (!moment) return;
    const timer = window.setTimeout(onDismiss, durationMs);
    const onKeyDown = () => onDismiss();
    window.addEventListener('keydown', onKeyDown, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [moment, onDismiss, durationMs]);

  if (!moment) return null;

  return (
    <div
      className="lunde-moment-backdrop"
      role="status"
      aria-live="polite"
      onPointerDown={onDismiss}
      onTouchStart={onDismiss}
      onTouchMove={onDismiss}
      onClick={onDismiss}
      onWheel={onDismiss}
    >
      <div
        className={`lunde-moment-card lunde-moment-card--${moment.kind}`}
      >
        <img
          src={moment.imageSrc}
          alt={moment.headline}
          className="lunde-moment-img"
          draggable={false}
        />
        {moment.kicker ? (
          <div className="lunde-moment-kicker">{moment.kicker}</div>
        ) : null}
        <div className="lunde-moment-headline display-font">{moment.headline}</div>
      </div>
    </div>
  );
};
