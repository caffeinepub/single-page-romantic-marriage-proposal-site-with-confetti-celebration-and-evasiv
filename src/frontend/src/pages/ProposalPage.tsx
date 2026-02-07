import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import HeartBackground from '@/components/HeartBackground';
import ConfettiCelebrationOverlay from '@/components/ConfettiCelebrationOverlay';
import { useEvasiveNoButton } from '@/hooks/useEvasiveNoButton';

export default function ProposalPage() {
  const [showCelebration, setShowCelebration] = useState(false);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const { position: noButtonPosition, handleMouseMove, handleTouchStart } = useEvasiveNoButton({
    noButtonRef,
    yesButtonRef,
  });

  const handleYesClick = () => {
    setShowCelebration(true);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      <HeartBackground />
      
      <main className="relative z-10 flex flex-col items-center justify-center px-4 py-8 text-center max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-12 sm:mb-16 text-primary leading-tight tracking-tight">
          Gul, will you be my wife?
        </h1>

        <div className="relative w-full min-h-[300px] sm:min-h-[400px] flex items-center justify-center">
          <Button
            ref={yesButtonRef}
            onClick={handleYesClick}
            size="lg"
            className="text-xl sm:text-2xl px-12 sm:px-16 py-6 sm:py-8 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-2xl transition-all duration-300 hover:scale-105 font-semibold"
          >
            Yes! 💕
          </Button>

          <Button
            ref={noButtonRef}
            onMouseMove={handleMouseMove}
            onTouchStart={handleTouchStart}
            variant="outline"
            size="lg"
            className="absolute text-lg sm:text-xl px-8 sm:px-12 py-4 sm:py-6 rounded-full border-2 border-muted-foreground/30 hover:border-muted-foreground/50 transition-none"
            style={{
              left: `${noButtonPosition.x}px`,
              top: `${noButtonPosition.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            No
          </Button>
        </div>

        <p className="mt-12 sm:mt-16 text-sm sm:text-base text-muted-foreground max-w-md mx-auto px-4">
          Take your time... but I think you know the answer 💖
        </p>
      </main>

      {showCelebration && <ConfettiCelebrationOverlay />}
    </div>
  );
}
