import { useEffect, useState } from 'react';

interface ConfettiPiece {
  id: number;
  left: string;
  backgroundColor: string;
  animationDuration: string;
  animationDelay: string;
}

export default function ConfettiCelebrationOverlay() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const colors = [
      'oklch(0.75 0.20 15)',
      'oklch(0.80 0.18 25)',
      'oklch(0.85 0.15 10)',
      'oklch(0.70 0.22 20)',
      'oklch(0.90 0.10 15)',
      'oklch(0.65 0.25 12)',
    ];

    const pieces: ConfettiPiece[] = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      animationDuration: `${Math.random() * 3 + 2}s`,
      animationDelay: `${Math.random() * 0.5}s`,
    }));

    setConfetti(pieces);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece"
          style={{
            left: piece.left,
            backgroundColor: piece.backgroundColor,
            animationDuration: piece.animationDuration,
            animationDelay: piece.animationDelay,
          }}
        />
      ))}

      <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
        <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary mb-6 sm:mb-8 leading-tight">
          I knew you'd say yes!
        </h2>
        <p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground">
          I love you! 💕
        </p>
        <div className="mt-12 sm:mt-16 text-6xl sm:text-7xl md:text-8xl animate-pulse">
          💖
        </div>
      </div>
    </div>
  );
}
