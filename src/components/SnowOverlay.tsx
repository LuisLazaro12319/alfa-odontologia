import React from 'react';

interface SnowOverlayProps {
  enabled: boolean;
}

const PARTICLES = [
  { left: '6%', size: 5, duration: '13s', delay: '0s' },
  { left: '14%', size: 4, duration: '17s', delay: '2s' },
  { left: '24%', size: 6, duration: '15s', delay: '4s' },
  { left: '37%', size: 4, duration: '19s', delay: '1s' },
  { left: '49%', size: 5, duration: '14s', delay: '5s' },
  { left: '61%', size: 6, duration: '16s', delay: '3s' },
  { left: '72%', size: 4, duration: '18s', delay: '6s' },
  { left: '84%', size: 5, duration: '14s', delay: '2.5s' },
  { left: '93%', size: 4, duration: '16s', delay: '4.5s' },
];

export const SnowOverlay: React.FC<SnowOverlayProps> = ({ enabled }) => {
  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="animate-snow-drift absolute top-0 rounded-full bg-gradient-to-br from-[#F7E7B4] to-[#D4AF37] shadow-[0_0_8px_rgba(212,175,55,0.65)]"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
};
