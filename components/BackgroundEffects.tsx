
import React, { useEffect, useState } from 'react';

const HeartIcon = ({ size, color }: { size: number; color: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

const BackgroundEffects: React.FC = () => {
  const [particles, setParticles] = useState<{ id: number; left: number; size: number; duration: number; delay: number; color: string }[]>([]);

  useEffect(() => {
    const colors = ['#fecaca', '#fca5a5', '#f87171', '#ef4444'];
    const newParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 15 + Math.random() * 20,
      duration: 10 + Math.random() * 10,
      delay: Math.random() * 10,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="heart-particle"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <HeartIcon size={p.size} color={p.color} />
        </div>
      ))}
    </div>
  );
};

export default BackgroundEffects;
